export function renderHtml(meta) {
  const safeTitle = meta.title || "فانوسك — علّقلي فانوس";
  const safeDesc = meta.description || "";
  const safeUrl = meta.url || "https://fanousak.rmdan.workers.dev";
  const initialSlug = meta.slug || "";

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:url" content="${safeUrl}" />
  <meta name="theme-color" content="#0a0e1c" />
  <script>
    (function(){var t;try{t=localStorage.getItem('fanousak_theme')}catch(e){}
    if(t!=='light'&&t!=='dark')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
    document.documentElement.setAttribute('data-theme',t);
    document.querySelector('meta[name="theme-color"]').content=t==='light'?'#f2f0ea':'#0a0e1c';})();
  </script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
    body {
      font-family: 'Cairo', system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
      background: radial-gradient(circle at top center, #172554 0%, #0b1120 55%, #070b14 100%);
      color: #f8fafc;
      min-height: 100vh;
    }
    .khayamiya-bar {
      background: repeating-linear-gradient(135deg, #b45309, #b45309 12px, #1e3a8a 12px, #1e3a8a 24px, #991b1b 24px, #991b1b 36px, #d97706 36px, #d97706 48px);
      height: 6px;
    }
    .glass {
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(251, 191, 36, 0.22);
      backdrop-filter: blur(10px);
    }
    .scene-balcony {
      background: linear-gradient(180deg, #0f172a 0%, #1e1b4b 45%, #451a03 100%);
    }
    .scene-iftar {
      background: linear-gradient(180deg, #7c2d12 0%, #9a3412 35%, #1e293b 100%);
    }
    @keyframes sway {
      0%, 100% { transform: rotate(-2deg); }
      50% { transform: rotate(2deg); }
    }
    .lantern-sway { transform-origin: top center; animation: sway 4.2s ease-in-out infinite; }
    .lantern-sway:nth-child(2n) { animation-duration: 3.5s; animation-delay: 0.3s; }
    .opt-pill.active {
      background: #f59e0b;
      color: #0f172a;
      border-color: #fbbf24;
      font-weight: 800;
    }
    .toast {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(90px);
      opacity: 0;
      transition: all 0.25s ease;
      z-index: 60;
    }
    .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
    /* ===== Design tokens ===== */
    :root{color-scheme:dark;--bg:#1c1e26;--surface:#262934;--raised:#323642;--line:rgba(255,255,255,.09);--ink:#f3f1ea;--muted:#a9b1c6;--lamp:#d9ab6b;--lamp-ink:#e6c28f;--teal-ink:#7fd1c4;--red-ink:#f19a90}
    :root[data-theme="light"]{color-scheme:light;--bg:#f3efe8;--surface:#fffdf9;--raised:#ebe5da;--line:rgba(27,36,64,.14);--ink:#1b2440;--muted:#4d566f;--lamp:#cf9a6b;--lamp-ink:#74441f;--teal-ink:#0f5f55;--red-ink:#9d2f24}
    html body{background:var(--bg);color:var(--ink);line-height:1.7}
    html .glass{background:var(--surface);border-color:var(--line);backdrop-filter:none}
    html .khayamiya-bar{height:3px;opacity:.75}
    html .shadow-2xl,html .shadow-xl,html .shadow-lg{box-shadow:none}
    html .lantern-sway{animation:none}
    html .scene-balcony{background:radial-gradient(ellipse at 50% 0,rgba(242,180,76,.16),transparent 65%),var(--surface);border-color:var(--line)}
    html .scene-iftar{background:radial-gradient(ellipse at 50% 100%,rgba(184,70,58,.22),transparent 65%),var(--surface);border-color:var(--line)}
    [data-theme] .text-white,[data-theme] .text-slate-100,[data-theme] .text-slate-200{color:var(--ink)}
    [data-theme] .text-slate-300,[data-theme] .text-slate-400{color:var(--muted)}
    [data-theme] .text-amber-100,[data-theme] .text-amber-200,[data-theme] .text-amber-300,[data-theme] [class*="text-amber-200/"]{color:var(--lamp-ink)}
    [data-theme] .text-emerald-200,[data-theme] .text-emerald-300{color:var(--teal-ink)}
    [data-theme] .text-rose-300{color:var(--red-ink)}
    [data-theme] .bg-slate-800,[data-theme] .bg-slate-900,[data-theme] [class*="bg-slate-900/"],[data-theme] [class*="bg-slate-950/"]{background-color:var(--raised)}
    [data-theme] .bg-slate-950{background-color:var(--bg)}
    [data-theme] .border-slate-600,[data-theme] .border-slate-700,[data-theme] [class*="border-slate-"]{border-color:var(--line)}
    [data-theme] input,[data-theme] textarea{color:var(--ink);background:var(--raised)}
    button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--lamp);outline-offset:2px}
    #previewBar{position:fixed;bottom:12px;right:12px;left:12px;z-index:55;display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
    #previewBar[hidden]{display:none}
    #previewBar button{background:var(--surface);color:var(--ink);border:1px solid var(--lamp);border-radius:99px;padding:8px 14px;font-weight:700;font-size:12px}
    .stage{position:relative;height:300px;perspective:700px;overflow:hidden;border-radius:24px;touch-action:pan-y;--wall:#1d2a52;--lamp3:#f2b44c}
    .room{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .25s}
    .wall{position:absolute;inset:-20px;background:radial-gradient(circle at 50% 20%,var(--lamp3),transparent 45%),var(--wall);transform:translateZ(-80px) scale(1.15)}
    .floor{position:absolute;left:-20%;right:-20%;bottom:-70px;height:170px;background:repeating-linear-gradient(90deg,#8a4b32 0 38px,#7a3f2a 38px 40px);transform:rotateX(68deg)}
    .rope{position:absolute;top:28px;left:0;right:0;border-top:2px solid #d9c7a0}
    .items{position:absolute;left:8px;right:8px;top:30px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;transform:translateZ(20px)}
    .lan{width:44px;background:none;border:0;color:#fff;font-size:11px;cursor:pointer}
    .lan i{display:block;height:52px;margin:14px 6px 4px;border-radius:40% 40% 45% 45%;border-top:8px solid #b8860b;background:linear-gradient(90deg,#b8463a,var(--lamp3) 50%,#b8463a);box-shadow:0 0 22px var(--lamp3)}
    .rail{position:absolute;bottom:0;left:0;right:0;height:80px;border-top:10px solid #c9a46a;background:repeating-linear-gradient(90deg,transparent 0 22px,#c9a46a 22px 30px);transform:translateZ(45px)}
    .iftar .rope,.iftar .rail{display:none}
    .iftar .items{top:auto;bottom:40px;align-items:flex-end}
    .iftar .lan i{font-style:normal;font-size:34px;background:#f3ead8;border:0;border-radius:50%;box-shadow:0 8px 10px rgba(0,0,0,.4);height:52px;margin:0 0 4px;line-height:52px}
    .custom{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
    .custom select,.custom button{padding:8px;border-radius:12px;border:1px solid var(--line);background:var(--raised);color:var(--ink);font-size:12px}
    .deco{position:absolute;left:0;right:0;top:0;height:26px;transform:translateZ(30px);background:conic-gradient(from 150deg at 50% 100%,transparent 0 0);display:flex;justify-content:space-around}
    .deco b{width:22px;height:24px;clip-path:polygon(0 0,100% 0,50% 100%);background:#e4453a}
    .deco b:nth-child(3n+2){background:#14a89a}.deco b:nth-child(3n){background:#ffc247}
    .deco.bulbs b{width:10px;height:14px;clip-path:none;border-radius:50%;margin-top:6px;box-shadow:0 0 12px 3px #ffc247;animation:tw 1.6s infinite alternate}
    .sky{position:absolute;inset:0;transform:translateZ(-40px);pointer-events:none}
    .sky span{position:absolute;color:#ffe9a8;animation:tw 2s infinite alternate}
    .city{position:absolute;bottom:78px;left:0;width:100%;height:90px;fill:#0b0620;opacity:.55}
    @keyframes tw{to{opacity:.3}}
    @media (prefers-reduced-motion:reduce){.sky span,.deco b{animation:none}}
    .stage .lan i.moon{border-radius:50%;border-top-width:4px}
    .stage .lan i.wood{border-radius:0;clip-path:polygon(50% 0,100% 25%,85% 100%,15% 100%,0 25%);background:repeating-linear-gradient(45deg,#6b3f1d 0 5px,var(--lamp3) 5px 8px)}
    .stage .lan i.tin{background:conic-gradient(#e4453a,#ffc247,#14a89a,#7b4fd1,#e4453a)}
    .iftar .lan i.moon,.iftar .lan i.wood,.iftar .lan i.tin{background:#f3ead8;clip-path:none;border-radius:50%}
    .stage{height:58vh;min-height:340px}.stage canvas{width:100%;height:100%;display:block}
    .dock{position:relative;margin-top:-28px;padding:18px;border-radius:28px 28px 0 0;background:var(--surface);display:grid;gap:10px;text-align:center}
    .big{width:100%;padding:14px;border-radius:16px;border:0;background:var(--lamp);color:#2a1606;font-weight:800;cursor:pointer}
    .links{display:flex;justify-content:space-around}.links button,.sheet .row{background:none;border:0;color:var(--ink);text-decoration:underline;cursor:pointer;padding:8px}
    dialog.sheet{margin:auto auto 0;width:100%;max-width:520px;max-height:85vh;border:0;border-radius:28px 28px 0 0;padding:20px;background:var(--surface);color:var(--ink);text-align:center}
    .sheet img{max-height:38vh;margin:8px auto;border-radius:16px}.sheet input{width:100%;padding:12px;border-radius:12px;margin:8px 0}
    html .khayamiya-bar{display:none}
    html body{overflow-x:hidden}
    html main{padding-top:0!important} #landingSection,#balconySection{margin-top:0!important}
    [data-theme="light"] .text-amber-400{color:var(--lamp-ink)}
    html #balconyHero{background:none;border:0;border-radius:0;padding:0}
    .stage{width:100vw;margin-inline:calc(50% - 50vw);height:52vh;border-radius:0}
    .dock{box-shadow:0 -10px 30px rgba(0,0,0,.25)}
    html .bg-amber-500,html .bg-amber-400,html .hover\\:bg-amber-400:hover{background:var(--lamp);color:#231708}
    html .bg-emerald-500{background:#a9c5b5;color:#14241c}
    html .big{background:var(--lamp);color:#231708}
    .custom{padding:12px;display:block}.custom select{display:none}.custom.hidden{display:none}
    .chips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 2px}
    .chips button{flex:none;padding:8px 14px;border-radius:99px;border:1px solid var(--line);background:var(--raised);color:var(--ink);cursor:pointer}
    .chips button[aria-pressed="true"],html .opt-pill.active{background:var(--lamp);color:#231708;border-color:var(--lamp);font-weight:700}
    #mStage .stage{width:100%;margin:0;height:210px;min-height:0;border-radius:16px}
    dialog.sheet{margin:auto;width:calc(100% - 32px);border-radius:24px}
    #openShareModalBtn{display:none}
    .ic{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.25em;margin-inline-end:6px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
    #menuPanel{position:absolute;top:100%;left:12px;z-index:60;display:grid;gap:8px;padding:12px;min-width:190px;background:var(--surface);border:1px solid var(--line);border-radius:16px}
    #menuPanel[hidden]{display:none}
    html #menuPanel button{width:100%;height:auto;padding:10px 12px;text-align:start;border-radius:12px;font-size:13px}
    .hbtn{padding:8px 12px;border-radius:12px;border:1px solid var(--line);background:var(--raised);color:var(--ink);font-size:12px;font-weight:700;cursor:pointer;position:relative}
    .dot{position:absolute;top:-3px;left:-3px;width:10px;height:10px;border-radius:50%;background:#e5484d}
    #menuPanel span{display:inline!important}
    .toast:not(.show){pointer-events:none;visibility:hidden}
    button,a,[role="button"]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    svg.ic{pointer-events:none}
    #sceneBalconyBtn,#sceneIftarBtn{display:none}
    .seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.seg button,.mine{padding:13px;border-radius:14px;border:1px solid var(--line);background:var(--raised);color:var(--ink);font-weight:800;cursor:pointer;text-align:center;display:block}
    .seg button[aria-pressed="true"]{background:var(--lamp);color:#231708}.mine{border-color:var(--lamp);margin-bottom:8px}
    html .toast, html .toast.show{background:var(--lamp);color:#231708;border-color:var(--lamp)}
    .chiplabel{font-size:12px;font-weight:800;color:var(--lamp-ink);text-align:start;margin:10px 2px 2px}
    #inviteBtn{position:sticky;bottom:12px;z-index:30;width:100%;display:block;text-align:center;padding:12px;border-radius:14px;border:1px solid var(--lamp);background:var(--surface);color:var(--ink);font-weight:800}
    .soon{transform:scale(1.08);box-shadow:0 0 24px var(--lamp)!important;transition:transform .4s}
    .boom{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-size:28px;font-weight:900;color:#231708;background:var(--lamp);animation:bm .5s ease-out}
    @keyframes bm{from{transform:scale(.2);opacity:0}}
    .patience{font-size:13px;color:var(--lamp-ink);text-align:center;margin-top:10px}
    html[dir="ltr"] body, html[dir="ltr"] .text-right{text-align:left}
    :root{--gold1:#ffe3a3;--gold2:#e08a5f} :root[data-theme="light"]{--gold1:#a8641c;--gold2:#8e3f3a}
    .ic{stroke:url(#gold);fill:var(--lamp);fill-opacity:.2;width:1.45em;height:1.45em;filter:drop-shadow(0 0 3px rgba(224,160,90,.55))}
    .big .ic,.bg-amber-500 .ic,.active .ic,[aria-pressed="true"] .ic{stroke:currentColor;filter:none}
    .stage canvas{touch-action:none;cursor:grab}
    input,textarea,select{font-size:16px!important}
    #balconyOwnerTitle[data-scene="balcony"]::before{content:'بلكونة فوانيس '} #balconyOwnerTitle[data-scene="iftar"]::before{content:'سفرة فطار '}
    html[lang="en"] #balconyOwnerTitle[data-scene="balcony"]::before{content:'Lantern balcony of '} html[lang="en"] #balconyOwnerTitle[data-scene="iftar"]::before{content:'Iftar table of '}
    .chips button.extra[aria-pressed="true"]{background:var(--lamp)}
    .hbtn,.chips button,html .pref-btn,html #menuPanel button,.mine,#inviteBtn,html .opt-pill{border-color:transparent}
    .hbtn{background:transparent;padding:8px 8px}
    .links button,.sheet .row{text-decoration:none}
    .chips{gap:6px}.chips button{padding:8px 13px}
    #cheer[hidden]{display:none} #cheer{margin-top:0}
    html,body{height:100%;overflow:hidden}
    #world{position:fixed;inset:0 0 0 0;top:var(--top,100px);bottom:var(--nav,84px)}
    #world>div,#world .stage{width:100%;height:100%;min-height:0;margin:0}
    #appNav{position:fixed;inset:auto 0 0 0;z-index:35;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:10px 10px calc(10px + env(safe-area-inset-bottom));background:var(--surface)}
    #appNav button{padding:10px 12px;border-radius:14px;border:0;background:var(--raised);color:var(--ink);font-weight:800;font-size:13px}
    #appNav button.big,#appNav button[aria-pressed="true"]{background:var(--lamp);color:#231708;width:auto}
    #appNav>div{width:100%;margin:0!important;justify-content:center}
    html body main{position:fixed;inset:auto 0 var(--nav,84px) 0;z-index:32;max-height:62%;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);border-radius:24px 24px 0 0;margin:0 auto;display:none;padding:14px!important}
    html body main.open{display:block}
    main [data-tab]{display:none!important}
    main.t-gifts [data-tab="gifts"],main.t-more [data-tab="more"],main.t-start [data-tab="start"]{display:block!important}
    main.t-decor [data-tab="decor"]:not(.hidden){display:block!important}
    main [data-tab][hidden],main [data-tab][style*="display: none"]{display:none!important}
    #worldTitle{position:fixed;z-index:31;top:calc(var(--top,100px) + 8px);left:50%;transform:translateX(-50%);padding:6px 16px;border-radius:99px;background:var(--surface);color:var(--ink);font-weight:800;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
    #previewBar{bottom:calc(var(--nav,84px) + 6px)}
  </style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body class="antialiased">
  <div class="khayamiya-bar w-full"></div>

  <!-- Header -->
  <header class="sticky top-0 z-40 glass border-x-0 border-t-0">
    <div class="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
      <a href="/" class="flex items-center gap-2.5 text-right">
        <span class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xl text-amber-300"><svg class="ic" style="margin:0" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M12 2v2M8 7h8l1.5 9h-11zM9 19h6M10 16l1-9M14 16l-1-9"/></svg></span>
        <div>
          <div class="text-lg font-black text-amber-300 leading-none">فانوسك</div>
          <div class="text-[11px] text-slate-300 font-semibold mt-0.5">رمضان في مصر حاجه تانيه</div>
        </div>
      </a>
      <div class="flex items-center gap-1.5 sm:gap-2">
        <button id="themeToggleBtn" type="button" aria-pressed="false" aria-label="الوضع النهاري" title="الوضع النهاري" class="w-9 h-9 rounded-lg bg-slate-800 border border-slate-600 cursor-pointer">☀️</button>
        <button id="audioToggleBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 border border-slate-600/70 text-slate-200 cursor-pointer" title="صوتيات شرعية بدون موسيقى">
          <span id="audioIcon">🔇</span> <span class="hidden sm:inline">الصوت</span>
        </button>
        <button id="openLoginBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 border border-amber-400/30 text-amber-200 cursor-pointer">
          دخول لبلكونتي
        </button>
        <button id="openHelpBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 border border-slate-600/70 text-slate-200 cursor-pointer">
          إزاي؟
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-5xl mx-auto px-4 py-6 pb-20 space-y-6">
    <!-- LANDING (when no slug) -->
    <section id="landingSection" class="hidden space-y-6">
      <div id="demoStage"></div>
      <div class="rounded-3xl p-6 sm:p-10 scene-balcony border border-amber-400/30 shadow-2xl text-center space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
          نفس الشهر في كل مكان، بس في مصر ليه طعم ونور تاني خالص · رمضان في مصر حاجه تانيه والسر في التفاصيل.
        </div>
        <h1 class="text-3xl sm:text-5xl font-black text-white leading-tight">
          افتح بلكونتك وخلي صحابك<br /><span class="text-amber-400">يعلّقولك فوانيس</span> ✨
        </h1>
        <p class="text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
            اعمل رابط باسمك من غير إيميل، وصحابك يعلّقوا فوانيس أو يحطوا حلويات على سفرتك. الدعوات بتتفتح مع مدفع أول رمضان.
        </p>

        <div class="max-w-md mx-auto pt-2 space-y-3">
          <input id="newOwnerName" type="text" maxlength="32" placeholder="اكتب اسمك اللي هيظهر لأصحابك..." class="w-full px-4 py-3.5 rounded-2xl bg-slate-950/80 border border-amber-400/40 focus:border-amber-400 focus:outline-none text-sm text-white text-center font-bold" />
          <div class="flex justify-center gap-2 text-xs">
            <button type="button" data-pref="balcony" class="pref-btn opt-pill active px-3.5 py-2 rounded-xl border border-slate-600 bg-slate-900 cursor-pointer">🏮 بلكونة وفوانيس</button>
            <button type="button" data-pref="iftar" class="pref-btn opt-pill px-3.5 py-2 rounded-xl border border-slate-600 bg-slate-900 cursor-pointer">🥤 سفرة الفطار</button>
          </div>
          <button id="createBalconyBtn" type="button" class="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base shadow-lg cursor-pointer">
            افتح بلكونتي دلوقتي 🏮
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="glass rounded-2xl p-5">
          <div class="text-2xl mb-2">1️⃣</div>
          <div class="font-extrabold text-white text-sm mb-1">افتح وانشر الرابط</div>
          <p class="text-xs text-slate-300 leading-relaxed">باسمك فقط، وبتاخد صورة ستوري جاهزة ورابط سحري لحفظ بلكونتك على واتساب.</p>
        </div>
        <div class="glass rounded-2xl p-5">
          <div class="text-2xl mb-2">2️⃣</div>
          <div class="font-extrabold text-white text-sm mb-1">علّقلي فانوس + سفرة</div>
          <p class="text-xs text-slate-300 leading-relaxed">الزائر يختار الفانوس والإضاءة والمشروب (كوكتيل/سوبيا/قمر الدين) ويكتب دعوته.</p>
        </div>
        <div class="glass rounded-2xl p-5">
          <div class="text-2xl mb-2">3️⃣</div>
          <div class="font-extrabold text-white text-sm mb-1">المفاجأة وقت المدفع</div>
          <p class="text-xs text-slate-300 leading-relaxed">الدعوات لا تُعرض أبداً قبل مغرب أول يوم رمضان بتوقيت القاهرة (تحقق من السيرفر).</p>
        </div>
      </div>
    </section>

    <!-- BALCONY PAGE (/h/:slug) -->
    <section id="balconySection" class="hidden space-y-6">
      <div id="balconyHero" class="rounded-3xl p-5 sm:p-8 scene-balcony border border-amber-400/30 shadow-2xl space-y-5">
        <div id="myStage"></div>
        <div class="dock">
          <p id="goalText"></p>
          <button type="button" class="big" id="shareBtn">انشر رابط بلكونتك</button>
          <div class="links"><button type="button" id="setBtn">إعدادات</button><button type="button" id="shopBtn">محل رمضان</button><button type="button" id="saharyBtn">المسحراتي</button></div>
        </div>
        <dialog id="sheet" class="sheet"></dialog>
        <div id="customBar" class="custom hidden">
          <select id="dWall" aria-label="لون الحيطة"><option value="0">الأساسي</option><option value="1">طوبي</option><option value="2">مريمية</option><option value="3">موف</option></select>
          <select id="dLamp" aria-label="لون النور"><option value="0">نور دهبي</option><option value="1">أحمر</option><option value="2">تركواز</option><option value="3">أبيض</option></select>
          <select id="dSound" aria-label="الصوت"></select>
          <select id="dDeco" aria-label="الزينة"><option value="0">زينة ورق</option><option value="1">فرع نور</option><option value="3">فوانيس أرضية</option><option value="2">من غير زينة</option></select>
          
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex bg-slate-950/70 border border-amber-400/30 rounded-full p-1 gap-1">
            <button id="sceneBalconyBtn" type="button" class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 cursor-pointer">🏮 البلكونة</button>
            <button id="sceneIftarBtn" type="button" class="px-3 py-1 rounded-full text-xs font-bold text-amber-100 hover:bg-slate-800 cursor-pointer">🥤 سفرة الفطار</button>
          </div>
          <span id="ownerBadge" class="hidden px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">✓ أنت صاحب البلكونة</span>
        </div>

        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p class="text-amber-300 text-xs font-bold mb-1">فانوسك · علّقلي فانوس في بلكونة</p>
            <h1 id="balconyOwnerTitle" class="text-2xl sm:text-4xl font-black text-white">...</h1>
            <p class="text-slate-200 text-xs sm:text-sm mt-1">الدعوات بتتفتح تلقائي مع مدفع مغرب أول يوم رمضان بتوقيت القاهرة.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button id="openGiftModalBtn" type="button" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg cursor-pointer">
              + علّقلي فانوس / حط على السفرة
            </button>
            <button id="openShareModalBtn" type="button" class="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-amber-400/30 text-amber-200 font-bold text-sm cursor-pointer">
              مشاركة الرابط
            </button>
          </div>
        </div>
      </div>

      <!-- Countdown -->
      <div class="glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div id="cdStatus" class="text-xs font-bold text-amber-300 mb-2">⏳ متبقي على فتح الفوانيس مع مدفع أول يوم رمضان:</div>
          <div class="flex items-center gap-2 text-center" dir="ltr">
            <div class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 min-w-[54px]"><div id="cdDays" class="text-lg font-black leading-none">--</div><div class="text-[10px] text-slate-400">يوم</div></div>
            <span class="text-amber-400 font-bold">:</span>
            <div class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 min-w-[54px]"><div id="cdHours" class="text-lg font-black leading-none">--</div><div class="text-[10px] text-slate-400">ساعة</div></div>
            <span class="text-amber-400 font-bold">:</span>
            <div class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 min-w-[54px]"><div id="cdMins" class="text-lg font-black leading-none">--</div><div class="text-[10px] text-slate-400">دقيقة</div></div>
            <span class="text-amber-400 font-bold">:</span>
            <div class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 min-w-[54px]"><div id="cdSecs" class="text-lg font-black text-amber-300 leading-none">--</div><div class="text-[10px] text-slate-400">ثانية</div></div>
          </div>
        </div>

        <div id="ownerToolsBar" class="hidden flex flex-wrap gap-2">
          <button id="openOwnerSettingsBtn" type="button" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-white cursor-pointer">
            🔐 إعدادات وحفظ البلكونة
          </button>
          
        </div>
      </div>

      <!-- Gifts Grid -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-lg font-extrabold text-white">الهدايا والدعوات (<span id="giftsCount">0</span>)</h2>
          <button id="refreshBtn" type="button" class="text-xs text-amber-300 font-bold hover:underline cursor-pointer">تحديث</button>
        </div>
        <div id="giftsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>
        <div id="emptyGiftsBox" class="hidden glass rounded-2xl p-8 text-center space-y-2">
          <div class="text-3xl">🏮</div>
          <div class="font-bold text-white text-sm">لسه محدش علّق فانوس هنا</div>
          <p class="text-xs text-slate-300">كن أول واحد يعلّق فانوس أو يشارك الرابط مع أصحابه!</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="max-w-5xl mx-auto px-4 pb-8 text-center text-[11px] text-slate-400">
    فانوسك · مشروع رمضاني إسلامي بروح وطابع مصري<br />معمول بروح مصرية.. وحب للتفاصيل الصغيرة<br />معمول بإيد ابن مصر
  </footer>

  <!-- Modal -->
  <div id="modalOverlay" class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="glass rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 border-amber-400/40 shadow-2xl">
      <div class="flex items-center justify-between gap-2">
        <h3 id="modalTitle" class="text-lg font-black text-amber-300"></h3>
        <button id="closeModalBtn" type="button" class="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer">×</button>
      </div>
      <div id="modalBody" class="text-sm text-slate-200 space-y-3"></div>
    </div>
  </div>

  <!-- Optional Sharia-compliant audio element (set src to your men-only nasheed/ibtihal/cannon MP3) -->
  <audio id="bgAudio" loop preload="none"></audio>

  <div id="toast" class="toast px-5 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs shadow-xl"></div>

  <div id="previewBar" hidden>
    <button id="pvTheme" type="button">ليلي / نهاري</button>
    <button id="pvScene" type="button">بلكونة / سفرة</button>
    <button id="pvLock" type="button">مقفول / مفتوح</button>
  </div>

  <script>
    const INITIAL_SLUG = ${JSON.stringify(initialSlug)};
    const params = new URLSearchParams(location.search);
    const recoverToken = params.get('recover') || '';
    const state = {
      slug: INITIAL_SLUG,
      balcony: null,
      ownerToken: '',
      serverOffsetMs: 0,
      unlockAtMs: 0,
      isUnlocked: false,
      scenePref: 'balcony',
      audioOn: false,
    };

    function getTokenKey(slug) { return 'fanousak_owner_' + slug; }

    function loadOwnerToken(slug) {
      if (!slug) return '';
      const hashMatch = location.hash.match(/owner=([A-Za-z0-9]+)/);
      if (hashMatch) {
        try { localStorage.setItem(getTokenKey(slug), hashMatch[1]); } catch {}
        history.replaceState(null, '', location.pathname + location.search);
        return hashMatch[1];
      }
      try { return localStorage.getItem(getTokenKey(slug)) || ''; } catch { return ''; }
    }

    function saveOwnerToken(slug, tok) {
      try { localStorage.setItem(getTokenKey(slug), tok); } catch {}
      state.ownerToken = tok;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(window._tt);
      window._tt = setTimeout(() => t.classList.remove('show'), 2500);
    }

    function copyText(text, msg = 'تم النسخ!') {
      const fb = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        document.body.removeChild(ta);
        showToast(msg);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(fb);
      } else fb();
    }

    function openModal(title, html) {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = html;
      document.getElementById('modalOverlay').classList.remove('hidden');
    }
    function closeModal() { document.getElementById('modalOverlay').classList.add('hidden'); }
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('modalOverlay').onclick = (e) => { if (e.target.id === 'modalOverlay') closeModal(); };

    function esc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    async function api(url, opts = {}) {
      const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (state.ownerToken) headers['Authorization'] = 'Bearer ' + state.ownerToken;
      const res = await fetch(url, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'حصل خطأ في الاتصال');
      return data;
    }

    function applyScene(scene) {
      const hero = document.getElementById('balconyHero');
      hero.classList.remove('scene-balcony', 'scene-iftar');
      hero.classList.add(scene === 'iftar' ? 'scene-iftar' : 'scene-balcony');
      if (state.balcony && state.lastGifts) { state.balcony.scenePref = scene; decorate(state.lastGifts); }
      document.getElementById('sceneBalconyBtn').className = scene === 'balcony'
        ? 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 cursor-pointer'
        : 'px-3 py-1 rounded-full text-xs font-bold text-amber-100 hover:bg-slate-800 cursor-pointer';
      document.getElementById('sceneIftarBtn').className = scene === 'iftar'
        ? 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 cursor-pointer'
        : 'px-3 py-1 rounded-full text-xs font-bold text-amber-100 hover:bg-slate-800 cursor-pointer';
    }

    function updateCountdown() {
      if (!state.unlockAtMs) return;
      const serverNow = Date.now() + state.serverOffsetMs;
      const diff = Math.max(0, state.unlockAtMs - serverNow);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
      document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
      document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
      document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
      if (diff === 0 && !state.isUnlocked) {
        loadBalcony();
      }
    }

    function renderGifts(gifts) {
      document.getElementById('giftsCount').textContent = gifts.length;
      state.lastGifts = gifts;
      document.getElementById('goalText').textContent = gifts.length < 3 ? '🎁 لما يوصلك 3 فوانيس، يظهر مدفع الإفطار في مكانك (' + gifts.length + ' من 3)' : '🎉 مبروك، مدفع الإفطار ظهر في مكانك';
      decorate(gifts);
      const grid = document.getElementById('giftsGrid');
      document.getElementById('emptyGiftsBox').classList.toggle('hidden', gifts.length > 0);
      grid.innerHTML = gifts.map(g => {
        const icon = g.mode === 'iftar' ? '🥤' : '🏮';
        const tags = [g.lanternShape, g.drink, g.dish].filter(Boolean).join(' · ');
        return \`
          <div class="lantern-sway glass rounded-2xl p-4 flex flex-col gap-3">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <div>
                  <div class="text-sm font-extrabold text-white">\${esc(g.senderName)}</div>
                  <div class="text-[11px] text-amber-200/90">\${esc(tags)}</div>
                </div>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold \${g.locked ? 'bg-slate-800 text-slate-300' : 'bg-emerald-500/20 text-emerald-300'}">
                \${g.locked ? 'مقفولة 🔒' : 'مفتوحة ✨'}
              </span>
            </div>
            <div class="bg-slate-950/60 rounded-xl p-3 text-xs leading-relaxed \${g.locked ? 'text-slate-400 select-none' : 'text-slate-100'}">
              \${g.locked ? '••••••• الدعوة مخفية لحد مدفع أول يوم رمضان •••••••' : esc(g.message)}
            </div>
            <div class="flex items-center justify-between text-[11px]">
              <button type="button" data-report="\${g.id}" class="text-amber-300 hover:underline font-semibold cursor-pointer">بلاغ</button>
              \${state.balcony.isOwner || g.mine ? \`<button type="button" style="margin-inline-start:auto" data-del="\${g.id}" class="text-rose-300 hover:underline font-bold cursor-pointer">حذف</button>\` : ''}
            </div>
          </div>\`;
      }).join('');

      grid.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
        try {
          await api('/api/balconies/' + state.slug + '/gifts/' + b.dataset.del + '?v=' + visitorId(), { method: 'DELETE' });
          if (!state.balcony.isOwner) { try { localStorage.removeItem('fanousak_sent_' + state.slug); } catch {} }
          showToast('تم حذف الرسالة');
          loadBalcony();
        } catch (e) { showToast(e.message); }
      });
      grid.querySelectorAll('[data-report]').forEach(b => b.onclick = async () => {
        try {
          await api('/api/balconies/' + state.slug + '/gifts/' + b.dataset.report + '/report', { method: 'POST' });
          showToast('تم إرسال البلاغ، شكراً لحرصك');
        } catch (e) { showToast(e.message); }
      });
    }

    async function loadBalcony() {
      try {
        const data = await api('/api/balconies/' + state.slug + '?v=' + visitorId() + (state.counted ? '' : ((state.counted = true), '&visit=1')));
        state.balcony = data;
        state.serverOffsetMs = data.serverNow - Date.now();
        state.unlockAtMs = data.unlockAtMs;
        state.isUnlocked = data.isUnlocked;

        document.getElementById('landingSection').classList.add('hidden');
        document.getElementById('balconySection').classList.remove('hidden');
        document.getElementById('balconyOwnerTitle').textContent = data.ownerName;
        document.getElementById('ownerBadge').classList.toggle('hidden', !data.isOwner);
        document.getElementById('ownerToolsBar').classList.toggle('hidden', !data.isOwner);
        document.getElementById('cdStatus').textContent = data.isUnlocked
          ? '🎆 ضرب المدفع! رمضان كريم — اتفتحت كل الدعوات'
          : '⏳ متبقي على فتح الفوانيس مع مدفع أول يوم رمضان:';

        applyScene(data.scenePref || 'balcony');
        renderGifts(data.gifts || []);
        updateCountdown();

        if (recoverToken) openFriendRecoverModal();
      } catch (e) {
        document.getElementById('landingSection').classList.remove('hidden');
        document.getElementById('balconySection').classList.add('hidden');
        showToast(e.message);
      }
    }

    // Landing creation
    document.querySelectorAll('.pref-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.pref-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.scenePref = btn.dataset.pref;
      };
    });

    document.getElementById('createBalconyBtn').onclick = async () => {
      const ownerName = document.getElementById('newOwnerName').value.trim();
      if (ownerName.length < 2) return showToast('اكتب اسمك الأول');
      try {
        const res = await api('/api/balconies', {
          method: 'POST',
          body: JSON.stringify({ ownerName, scenePref: state.scenePref }),
        });
        saveOwnerToken(res.slug, res.ownerToken);
        const waText = encodeURIComponent(\`رابط بلكونتي السري في فانوسك (لنفسي فقط لا أشاركه):\n\${res.magicUrl}\nالرمز الاحتياطي: \${res.backupCode}\`);
        openModal('مبروك! بلكونتك جاهزة 🏮', \`
          <p class="text-xs text-slate-300">احتفظ بالرمز الاحتياطي أو ابعته لنفسك على واتساب عشان تقدر تدخل من أي موبايل:</p>
          <div class="bg-slate-900 border border-amber-400/40 rounded-xl p-3 text-center">
            <div class="text-[11px] text-slate-400">الرمز الاحتياطي (يظهر مرة واحدة)</div>
            <div class="text-lg font-black text-amber-300 font-mono mt-1">\${res.backupCode}</div>
          </div>
          <div class="flex flex-col gap-2">
            <a href="https://wa.me/?text=\${waText}" target="_blank" class="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs text-center">احفظ الرابط السري في واتسابي</a>
            <button id="goToNewBalconyBtn" type="button" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs cursor-pointer">ادخل بلكونتي دلوقتي ←</button>
          </div>\`);
        document.getElementById('goToNewBalconyBtn').onclick = () => { location.href = '/h/' + res.slug; };
      } catch (e) { showToast(e.message); }
    };

    // Gift modal
    document.getElementById('openGiftModalBtn').onclick = () => {
      const draft = { mode: 'both', lanternShape: 'فانوس صاج ملوّن', lanternGlow: 'ذهبي دافئ', drink: 'عصير كوكتيل مصري', dish: 'كنافة' };
      openModal('علّقلي فانوس / حط على السفرة', \`
        <div class="space-y-3 text-xs">
          <div>
            <div class="font-bold text-amber-300 mb-1.5">اختار نوع الهدية:</div>
            <div class="flex flex-wrap gap-1.5" id="mMode">
              <button type="button" data-v="both" class="opt-pill active px-3 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">الاتنين مع بعض</button>
              <button type="button" data-v="lantern" class="opt-pill px-3 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">🏮 فانوس بس</button>
              <button type="button" data-v="iftar" class="opt-pill px-3 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">🥤 سفرة الفطار بس</button>
            </div>
          </div>
          <div id="mLanternBox" class="space-y-2">
            <div class="font-bold text-amber-300">شكل الفانوس:</div>
            <div class="flex flex-wrap gap-1.5" id="mShape">
              <button type="button" data-v="فانوس صاج ملوّن" class="opt-pill active px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">صاج ملوّن</button>
              <button type="button" data-v="فانوس خشب أرابيسك" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">خشب أرابيسك</button>
              <button type="button" data-v="فانوس هلال" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">هلال</button><button type="button" data-v="فانوس صاج قديم بشمعة" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">صاج قديم بشمعة</button>
            </div>
            <div class="font-bold text-amber-300">لون الإضاءة:</div>
            <div class="flex flex-wrap gap-1.5" id="mGlow">
              <button type="button" data-v="ذهبي دافئ" class="opt-pill active px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">ذهبي دافئ</button>
              <button type="button" data-v="أخضر زمردي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">أخضر زمردي</button>
              <button type="button" data-v="أزرق نيلي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">أزرق نيلي</button>
              <button type="button" data-v="أحمر خيامية" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">أحمر خيامية</button>
            </div>
          </div>
          <div id="mIftarBox" class="space-y-2">
            <div class="font-bold text-amber-300">مشروب على السفرة:</div>
            <div class="flex flex-wrap gap-1.5" id="mDrink">
              <button type="button" data-v="عصير كوكتيل مصري" class="opt-pill active px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">🥤 كوكتيل مصري</button>
              <button type="button" data-v="سوبيا" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">سوبيا</button>
              <button type="button" data-v="قمر الدين" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">قمر الدين</button>
              <button type="button" data-v="تمر هندي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">تمر هندي</button>
              <button type="button" data-v="كركديه" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">كركديه</button>
          <button type="button" data-v="عرقسوس" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">عرقسوس</button>
            </div>
            <div class="font-bold text-amber-300">طبق حلو:</div>
            <div class="flex flex-wrap gap-1.5" id="mDish">
              <button type="button" data-v="كنافة" class="opt-pill active px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">كنافة</button>
              <button type="button" data-v="قطايف" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">قطايف</button><button type="button" data-v="بسبوسة" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بسبوسة</button><button type="button" data-v="بقلاوة" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بقلاوة</button><button type="button" data-v="أم علي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">أم علي</button><button type="button" data-v="بلح الشام" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بلح الشام</button><button type="button" data-v="لقمة القاضي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">لقمة القاضي</button><button type="button" data-v="مهلبية" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">مهلبية</button><button type="button" data-v="غريبة" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">غريبة</button><button type="button" data-v="بلح سيوي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بلح سيوي</button><button type="button" data-v="بلح زغلول" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بلح زغلول</button><button type="button" data-v="رطب سماني" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">رطب سماني</button><button type="button" data-v="بلح أمهات" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بلح أمهات</button><button type="button" data-v="بلح برتمودا" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">بلح برتمودا</button><button type="button" data-v="تمر مجدول" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">تمر مجدول</button>
              <button type="button" data-v="خشاف وبلح سيوي" class="opt-pill px-2.5 py-1.5 rounded-lg border border-slate-600 bg-slate-800 cursor-pointer">خشاف وبلح</button>
            </div>
          </div>
          <input id="gSender" type="text" maxlength="32" placeholder="اسمك" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white" />
          <textarea id="gMsg" rows="3" maxlength="400" placeholder="اكتب دعوتك أو تهنئتك الرمضانية..." class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white"></textarea>
          <button id="gSendBtn" type="button" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm cursor-pointer">✨ علّق الهدية دلوقتي</button>
        </div>\`);

      const host = window.giftPreview || (window.giftPreview = Object.assign(document.createElement('div'), { id: 'mStage' }));
      document.getElementById('mMode').parentElement.before(host);
      const iftar = state.balcony && state.balcony.scenePref === 'iftar';
      draft.mode = iftar ? 'iftar' : 'lantern';
      document.getElementById('mMode').parentElement.classList.add('hidden');
      document.getElementById('mLanternBox').classList.toggle('hidden', iftar);
      document.getElementById('mIftarBox').classList.toggle('hidden', !iftar);
      const live = () => makeStage(host, 'preview', [draft]);
      live();
      const msg = document.getElementById('gMsg');
      const ready = document.createElement('div'); ready.className = 'chips';
      ['كل سنة وإنت طيب، وابعد عني قبل المغرب', 'اللهم إني صايم، متكلمنيش غير بعد الكنافة', 'رمضان في مصر حاجة تانية، وإنت كمان', 'ينعاد عليك بالخير واليمن والبركات', 'الفطار عندك النهارده، ومفيش اعتذار', 'تقبل الله منا ومنكم، ومتنساش تعزمني'].forEach(t => {
        const c = document.createElement('button'); c.type = 'button'; c.textContent = t;
        c.onclick = () => { msg.value = t; msg.dispatchEvent(new Event('input')); };
        ready.append(c);
      });
      msg.before(ready);
      const title = document.getElementById('modalTitle');
      if (title) title.textContent = iftar ? 'حط حاجة على السفرة' : 'علّقلي فانوس';
      const bind = (id, key, cb) => {
        const el = document.getElementById(id);
        el.querySelectorAll('button').forEach(b => b.onclick = () => {
          el.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          draft[key] = b.dataset.v;
          if (cb) cb();
          live();
        });
      };
      bind('mMode', 'mode', () => {
        document.getElementById('mLanternBox').classList.toggle('hidden', draft.mode === 'iftar');
        document.getElementById('mIftarBox').classList.toggle('hidden', draft.mode === 'lantern');
      });
      bind('mShape', 'lanternShape');
      bind('mGlow', 'lanternGlow');
      bind('mDrink', 'drink');
      bind('mDish', 'dish');

      document.getElementById('gSendBtn').onclick = async () => {
        const senderName = document.getElementById('gSender').value.trim();
        const message = document.getElementById('gMsg').value.trim();
        try {
          await api('/api/balconies/' + state.slug + '/gifts', {
            method: 'POST',
            body: JSON.stringify({ ...draft, senderName, message, visitorId: visitorId() }),
          });
          try { localStorage.setItem('fanousak_sent_' + state.slug, '1'); } catch {}
          closeModal();
          showToast('تم تعليق فانوسك بنجاح ✨');
          if (typeof confetti === 'function') confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
          loadBalcony();
        } catch (e) { showToast(e.message); }
      };
    };

    // Share modal + Canvas Story PNG
    document.getElementById('openShareModalBtn').onclick = () => {
      const shareUrl = location.origin + '/h/' + state.slug;
      openModal('انشر رابط بلكونتك', \`
        <p class="text-xs text-slate-300">انسخ الرابط أو حمل صورة الستوري وحطها على إنستجرام وواتساب وفيسبوك:</p>
        <div class="bg-slate-900 border border-slate-700 rounded-xl p-2.5 flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono text-amber-300 truncate" dir="ltr">\${shareUrl}</span>
          <button id="mCopyUrl" type="button" class="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer">نسخ</button>
        </div>
        <div class="flex flex-col sm:flex-row gap-2">
          <button id="mDownloadStory" type="button" class="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs cursor-pointer">حفظ صورة الستوري (PNG)</button>
          <a href="https://wa.me/?text=\${encodeURIComponent('بلكونتي ناقصها فانوسك.. سيبلي دعوة حلوة تتفتح مع المدفع\\n' + shareUrl)}" target="_blank" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-white font-bold text-xs text-center">مشاركة واتساب</a>
        </div>\`);
      document.getElementById('mCopyUrl').onclick = () => copyText(shareUrl, 'تم نسخ الرابط!');
      document.getElementById('mDownloadStory').onclick = () => downloadStory(state.balcony.ownerName, shareUrl);
    };

    function downloadStory(name, shareUrl) {
      const c = document.createElement('canvas'); c.width = 720; c.height = 1280;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, 1280);
      g.addColorStop(0, '#172554'); g.addColorStop(0.55, '#1e1b4b'); g.addColorStop(1, '#451a03');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
      ctx.strokeStyle = 'rgba(251,191,36,0.55)'; ctx.lineWidth = 6; ctx.strokeRect(28, 28, 664, 1224);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fcd34d'; ctx.font = 'bold 36px Cairo, Arial'; ctx.fillText('فانوسك · رمضان كريم', 360, 220);
      ctx.font = '120px serif'; ctx.fillText('🏮', 360, 440);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 68px Cairo, Arial'; ctx.fillText('علّقلي فانوس', 360, 620);
      ctx.fillStyle = '#fde68a'; ctx.font = 'bold 42px Cairo, Arial'; ctx.fillText('في بلكونة ' + name, 360, 700);
      ctx.fillStyle = '#e2e8f0'; ctx.font = '30px Cairo, Arial';
      ctx.fillText('وسيبلي عصير كوكتيل ودعوة حلوة', 360, 810);
      ctx.fillText('تتفتح مع مدفع أول يوم رمضان', 360, 860);
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(150, 950, 420, 84);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 34px Cairo, Arial'; ctx.fillText('اضغط وعلّق فانوسك', 360, 1004);
      ctx.fillStyle = '#94a3b8'; ctx.font = '22px monospace'; ctx.fillText(shareUrl.replace(/^https?:\\/\\//,''), 360, 1140);
      const a = document.createElement('a'); a.download = 'fanousak-story.png'; a.href = c.toDataURL('image/png'); a.click();
      showToast('تم حفظ صورة الستوري!');
    }

    // Owner Settings Modal
    document.getElementById('openOwnerSettingsBtn').onclick = () => {
      openModal('إعدادات وحفظ البلكونة', \`
        <div class="space-y-3 text-xs">
          <div class="space-y-1.5">
            <label class="font-bold text-amber-300">حط كلمة سر (عشان تدخل من أي موبايل):</label>
            <input id="pwNew" type="password" placeholder="6 خانات على الأقل" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-600 text-white" />
            <button id="pwSaveBtn" type="button" class="w-full py-2 rounded-xl bg-amber-500 text-slate-950 font-bold cursor-pointer">حفظ كلمة السر</button>
          </div>
          <div class="hidden border-t border-slate-700 pt-3 space-y-2">
            <div class="font-bold text-emerald-300">الاسترجاع عن طريق صديقين:</div>
            <button id="startRecBtn" type="button" class="w-full py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer">إنشاء رابط تأكيد للأصحاب</button>
            <div id="recResult" class="text-[11px] text-slate-300"></div>
          </div>
        </div>\`);
      document.getElementById('pwSaveBtn').onclick = async () => {
        try {
          await api('/api/balconies/' + state.slug + '/password', { method: 'POST', body: JSON.stringify({ password: document.getElementById('pwNew').value }) });
          document.activeElement.blur(); closeModal(); showToast('تم حفظ كلمة السر بنجاح ✓');
        } catch (e) { showToast(e.message); }
      };
      document.getElementById('startRecBtn').onclick = async () => {
        try {
          const r = await api('/api/balconies/' + state.slug + '/recovery/start', { method: 'POST' });
          document.getElementById('recResult').innerHTML = \`ابعت الرابط ده لصديقين: <br><span class="font-mono text-amber-300 break-all">\${r.confirmUrl}</span>\`;
        } catch (e) { showToast(e.message); }
      };
    };

    // Login Modal
    document.getElementById('openLoginBtn').onclick = () => {
      openModal('ادخل لبلكونتك', \`
        <div class="space-y-3 text-xs">
          <input id="lSlug" type="text" value="\${esc(state.slug)}" placeholder="الصق رابط مكانك هنا" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white" dir="ltr" />
          <input id="lSecret" type="password" placeholder="كلمة السر أو الرمز الاحتياطي (FNS-...)" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-600 text-white" />
          <button id="lSubmitBtn" type="button" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black cursor-pointer">دخول</button>
        </div>\`);
      document.getElementById('lSubmitBtn').onclick = async () => {
        const raw = document.getElementById('lSlug').value.trim();
        if (raw.includes('#owner=') && raw.includes('/h/')) { location.href = '/h/' + raw.split('/h/')[1]; return; }
        const slug = raw.split('/h/').pop().split('#')[0].split('?')[0].toLowerCase();
        const secret = document.getElementById('lSecret').value.trim();
        try {
          const res = await api('/api/balconies/' + slug + '/login', { method: 'POST', body: JSON.stringify({ secret }) });
          saveOwnerToken(slug, res.ownerToken);
          closeModal();
          location.href = '/h/' + slug;
        } catch (e) { showToast(e.message); }
      };
    };

    function openFriendRecoverModal() {
      openModal('ساعد صاحبك يرجّع بلكونته', \`
        <p class="text-xs text-slate-300">اكتب اسمك ونفس الرسالة (أو أول كام كلمة منها) اللي بعتها لصاحب البلكونة:</p>
        <div class="space-y-2 text-xs">
          <input id="rName" type="text" placeholder="اسمك اللي كتبته في الفانوس" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-600 text-white" />
          <textarea id="rMsg" rows="3" placeholder="الرسالة أو جزء منها..." class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-600 text-white"></textarea>
          <button id="rSubmit" type="button" class="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black cursor-pointer">تأكيد</button>
        </div>\`);
      document.getElementById('rSubmit').onclick = async () => {
        try {
          const res = await api('/api/recovery/' + recoverToken + '/confirm', {
            method: 'POST',
            body: JSON.stringify({ senderName: document.getElementById('rName').value, message: document.getElementById('rMsg').value }),
          });
          showToast(res.message);
          if (res.approved) {
            openModal('تم الاسترجاع بنجاح! ✓', \`<p class="text-xs">الرمز الاحتياطي الجديد:</p><div class="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-center font-black text-lg">\${res.newBackupCode}</div>\`);
          } else { closeModal(); }
        } catch (e) { showToast(e.message); }
      };
    }

    document.getElementById('openHelpBtn').onclick = () => {
      openModal('إزاي فانوسك شغال؟', \`
        <div class="text-xs space-y-2 leading-relaxed">
          <p><strong>١. افتح بلكونتك:</strong> باسمك فقط من غير إيميل أو تسجيل معقّد.</p>
          <p><strong>٢. علّقلي فانوس:</strong> صحابك يختاروا فانوس للبلكونة او مشروب وطبق مصري اصيل تفطر بيهم على سفرة الفطار، ويكتبوا رسالة او دعوة.</p>
          <p><strong>٣. لحظة المدفع:</strong> السيرفر بيخفي الرسائل تلقائياً لحد مغرب أول يوم رمضان بتوقيت القاهرة.</p>
        </div>\`);
    };

    document.getElementById('sceneBalconyBtn').onclick = () => applyScene('balcony');
    document.getElementById('sceneIftarBtn').onclick = () => applyScene('iftar');
    document.getElementById('refreshBtn').onclick = loadBalcony;

    document.getElementById('audioToggleBtn').onclick = () => {
      state.audioOn = !state.audioOn;
      document.getElementById('audioIcon').textContent = state.audioOn ? '🔊' : '🔇';
      const el = document.getElementById('bgAudio');
      if (state.audioOn && el.src) { el.play().catch(() => {}); }
      else { el.pause(); }
      showToast(state.audioOn ? 'تم تشغيل الصوت' : 'تم كتم الصوت');
    };

    // Theme switcher
    const themeBtn = document.getElementById('themeToggleBtn');
    function setTheme(t, save) {
      document.documentElement.setAttribute('data-theme', t);
      document.querySelector('meta[name="theme-color"]').content = t === 'light' ? '#f2f0ea' : '#0a0e1c';
      themeBtn.setAttribute('aria-pressed', String(t === 'light'));
      if (save) { try { localStorage.setItem('fanousak_theme', t); } catch {} }
    }
    function flipTheme() { setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true); }
    themeBtn.onclick = flipTheme;
    setTheme(document.documentElement.getAttribute('data-theme'), false);

    // 3D stage and owner decoration
    const WALLS = ['#46527a', '#9a6a60', '#617c70', '#73617c'];
    const LAMPS = ['#e8c27a', '#dca193', '#a3c6ba', '#efe6d2'];
    // Put licensed, vocal-only MP3 links in url. The first one is the default.
    const SOUNDS = [{ name: 'ابتهال', url: '' }, { name: 'أناشيد', url: '' }, { name: 'تلاوة هادئة', url: '' }, { name: 'بدون صوت', url: '' }];
    const DISH = ['🍹', '🥤', '🍮', '🥟', '🌴', '🍯'];
    // Three.js scene: balcony or iftar table
    const views = new WeakMap();
    function makeStage(box, scene, gifts) {
      if (!window.THREE) { box.textContent = 'المشهد محتاج إنترنت، حدّث الصفحة'; return; }
      let v = views.get(box);
      if (!v) {
        box.innerHTML = '<div class="stage"></div>';
        const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .95;
        r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
        box.firstChild.append(r.domElement);
        v = { r: r, cam: new THREE.PerspectiveCamera(48, 1, .1, 100), turn: 0 };
        views.set(box, v);
        const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
        r.domElement.onclick = e => {
          if (v.dragged && v.dragged()) return;
          const q = r.domElement.getBoundingClientRect();
          pt.set((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2);
          ray.setFromCamera(pt, v.cam);
          const hit = ray.intersectObjects(v.world.children, true).find(x => x.object.userData.gift);
          if (!hit) return;
          const g = hit.object.userData.gift;
          showToast(g.locked || !g.message ? 'رسالة ' + g.senderName + ' مقفولة لحد المدفع 🔒' : g.senderName + ': ' + g.message);
        };
        v.tilt = 0;
        let last = null, moved = 0, fingers = 0;
        const el = r.domElement, clamp = (n, a) => Math.min(a, Math.max(-a, n));
        el.addEventListener('pointerdown', e => { fingers++; last = { x: e.clientX, y: e.clientY }; if (fingers === 1) moved = 0; });
        el.addEventListener('pointermove', e => {
          if (!last || fingers !== 1) return;
          const dx = e.clientX - last.x, dy = e.clientY - last.y; last = { x: e.clientX, y: e.clientY };
          moved += Math.abs(dx) + Math.abs(dy);
          v.turn = clamp(v.turn + dx * .005, .6); v.tilt = clamp(v.tilt + dy * .003, .45);
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, () => { if (n !== 'pointerleave' || last) fingers = Math.max(0, fingers - 1); last = null; }));
        v.dragged = () => moved > 10;
        v.zoom = 1;
        let start = 0, base = 1;
        const span = e => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const zoomTo = z => { v.zoom = Math.min(2.4, Math.max(.7, z)); };
        r.domElement.addEventListener('touchstart', e => { if (e.touches.length === 2) { e.preventDefault(); start = span(e); base = v.zoom; } }, { passive: false });
        r.domElement.addEventListener('touchmove', e => { if (e.touches.length === 2 && start) { e.preventDefault(); zoomTo(base * span(e) / start); } }, { passive: false });
        r.domElement.addEventListener('touchend', () => { start = 0; });
        r.domElement.addEventListener('gesturestart', e => e.preventDefault());
        r.domElement.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); zoomTo(v.zoom - e.deltaY / 100); } }, { passive: false });
        const loop = t => {
          requestAnimationFrame(loop);
          const w = box.firstChild.clientWidth, hh = box.firstChild.clientHeight;
          if (!w) return;
          if (v.w !== w || v.h !== hh) { v.w = w; v.h = hh; r.setSize(w, hh, false); v.cam.aspect = w / hh; v.cam.updateProjectionMatrix(); }
          if (v.inside) {
            const z = 12.8 * Math.max(1, Math.sqrt(.75 / v.cam.aspect)) - (v.zoom - 1) * 6;
            v.cam.position.set(v.turn * 1.5, 3.4, z);
            v.cam.lookAt(-v.turn * 4.5, 2.5 + v.tilt * 6, -1.5);
          } else {
            const far = (v.close ? (v.food ? 3.4 : 6) : 11 * Math.max(1, 1.1 / v.cam.aspect)) / v.zoom;
            const y = (v.close ? (v.food ? 3.2 : 2.6) : v.table ? 5.4 : 3.6) + v.tilt * 7;
            v.cam.position.set(-Math.sin(v.turn) * far, y, Math.cos(v.turn) * far);
            v.cam.lookAt(v.close && v.food ? .25 : 0, v.close ? (v.food ? 1.75 : 2.1) : 2.2, v.close && v.food ? 1 : 0);
          }
          v.glow.forEach((m, n) => m.emissiveIntensity = .75 + Math.sin(t / 400 + n) * .2);
          r.render(v.world, v.cam);
        };
        requestAnimationFrame(loop);
      }
      const W = v.world = new THREE.Scene(); v.glow = [];
      const mat = (c, e) => new THREE.MeshStandardMaterial({ color: c, emissive: e || 0, roughness: .7 });
      const shade = world => {
        const sun = new THREE.DirectionalLight('#ffe2b8', .55); sun.position.set(3, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002;
        Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 9, bottom: -3 }); world.add(sun);
        world.traverse(o => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
      };
      const crescent = (size, x, y, z) => {
        const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d');
        const face = document.createElement('canvas'); face.width = face.height = 512; const f = face.getContext('2d');
        const g = f.createRadialGradient(190, 200, 20, 256, 256, 180); g.addColorStop(0, '#fffdf2'); g.addColorStop(.75, '#f3e3ad'); g.addColorStop(1, '#d9bd76');
        f.fillStyle = g; f.beginPath(); f.arc(256, 256, 170, 0, 7); f.fill();
        for (let i = 0; i < 70; i++) { const an = i * 2.4, rr = 165 * Math.sqrt((i + 1) / 70); f.fillStyle = 'rgba(150,120,60,' + (.06 + (i % 5) * .025) + ')'; f.beginPath(); f.arc(256 + Math.cos(an) * rr, 256 + Math.sin(an) * rr, 4 + (i * 7) % 17, 0, 7); f.fill(); }
        f.globalCompositeOperation = 'destination-out'; f.fillStyle = '#000'; f.shadowColor = '#000'; f.shadowBlur = 14; f.beginPath(); f.arc(335, 210, 160, 0, 7); f.fill();
        q.shadowColor = 'rgba(255,232,160,.9)'; q.shadowBlur = 55; q.drawImage(face, 0, 0); q.shadowBlur = 0; q.drawImage(face, 0, 0);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, toneMapped: false, depthWrite: false }));
        m.position.set(x, y, z); W.add(m); return m;
      };
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); W.add(o); return o; };
      const B = (x, y, z) => new THREE.BoxGeometry(x, y, z), C = (a, b, c, s) => new THREE.CylinderGeometry(a, b, c, s || 16);
      v.wall = mat('#46527a'); v.lamp = mat('#e8c27a', '#e8c27a');
      W.background = new THREE.Color('#120c2e');
      W.add(new THREE.HemisphereLight('#c9c2ff', '#4a2a18', .7));
      const sun = new THREE.PointLight('#ffd58a', .9, 30); sun.position.set(0, 5, 4); W.add(sun);
      add(B(60, 40, .4), v.wall, 0, 8, -2.4);
      add(B(60, .3, 14), mat('#a2836d'), 0, -.2, 3);
      const table = scene === 'iftar'; v.table = table; const night = !table;
      if (table) v.wall.color.set('#5e2f36');
      v.wall.color.set(table ? '#5e2f36' : '#46527a');
      const pattern = (bg, rx, ry) => {
        const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d');
        q.fillStyle = bg; q.fillRect(0, 0, 128, 128);
        [['#e8d6b0', 56], ['#3f6f78', 42], ['#c58a4b', 28], ['#7d3f3a', 14]].forEach((d, i) => { q.fillStyle = d[0]; q.beginPath(); for (let k = 0; k < 16; k++) { const an = k * Math.PI / 8, rr = d[1] * (k % 2 ? .65 : 1); q.lineTo(64 + Math.cos(an) * rr, 64 + Math.sin(an) * rr); } q.fill(); });
        const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
        return new THREE.MeshStandardMaterial({ map: t, roughness: .95 });
      };
      if (table) [-4.3, 4.3].forEach(x => add(B(2.6, 7, .1), pattern('#8e3f3a', 2, 5), x, 3.4, -2.1));
      if (table) add(B(6.4, .04, 3.6), pattern('#7d3f3a', 5, 3), 0, -.02, 1);
      if (!table) {
      // mashrabiya window with arch
      add(B(2.6, 2.4, .2), mat('#8f7d68', '#2a2015'), 0, 2.6, -2.15);
      add(new THREE.CircleGeometry(1.3, 32, 0, Math.PI), mat('#8f7d68', '#2a2015'), 0, 3.8, -2.04);
      for (let i = -5; i <= 5; i++) { add(B(.07, 2.4, .1), mat('#5b3418'), i * .24, 2.6, -2); add(B(2.6, .07, .1), mat('#5b3418'), 0, 2.6 + i * .22, -2); }
      // crescent and stars
      }
      if (night) {
      crescent(1.8, -3, 5.6, -2);
      [[-1.5, 6], [1.6, 5.7], [3.2, 6.1], [2.6, 4.6], [-3.6, 4.2]].forEach(s => add(new THREE.OctahedronGeometry(.11), mat('#fff', '#ffe9a8'), s[0], s[1], -2));
      }
      // paper bunting
      v.deco = new THREE.Group(); W.add(v.deco);
      for (let i = 0; i < 15; i++) {
        const f = new THREE.Mesh(new THREE.ConeGeometry(.22, .45, 3), mat(['#c8776a', '#7fa79b', '#d9b47a'][i % 3]));
        const x = -4.2 + i * .6; f.position.set(x, 5 + x * x * .03, -1.2); f.rotation.x = Math.PI; v.deco.add(f);
      }
      if (gifts.length >= 3) { const gun = add(C(.16, .24, 1.4), mat('#222'), 2.9, .6, 3.3); gun.rotation.z = 1.2; add(new THREE.TorusGeometry(.35, .09, 8, 24), mat('#6b3f1d'), 2.9, .3, 3.6); }
      v.extra = new THREE.Group(); W.add(v.extra);
      const put = (o) => { v.extra.add(o); return o; };
      for (let i = 0; i < 15; i++) { const x = -4.2 + i * .6, o = put(add(new THREE.SphereGeometry(.13, 10, 10), mat('#f3d9a0', '#e8c27a'), x, 4.9 + x * x * .03, -1.2)); o.userData.kind = 1; }
      const floorSpots = [[-2.6, 1.1], [-2, .8], [2.6, 1]];
      if (table) {
        add(C(3.2, 3.2, .18, 48), mat('#b07a45'), 0, 1, .8); add(C(.5, .8, 1, 24), mat('#6b3f1d'), 0, .4, .8);

      } else if (scene !== 'preview') {
        for (let i = -12; i <= 12; i++) add(C(.07, .07, 1.2, 8), mat('#d8b27a'), i * .32, .55, 2.6);
        add(B(8.2, .18, .3), mat('#d8b27a'), 0, 1.2, 2.6);
        add(C(.02, .02, 8, 6), mat('#d9c7a0'), 0, 4.5, .4).rotation.z = Math.PI / 2;
      }
      const DRINKS = { 'سوبيا': '#efe9da', 'قمر الدين': '#e09a4f', 'تمر هندي': '#7a4a32', 'كركديه': '#9c3b4a', 'عرقسوس': '#4a2f22', 'عصير كوكتيل مصري': '#dc8a6a' };
      const GLOWS = { 'ذهبي دافئ': '#e8c27a', 'أخضر زمردي': '#86b8a4', 'أزرق نيلي': '#8496c4', 'أحمر خيامية': '#cf8175' };
      const dishOf = (name, x, y, z, tag) => {
        tag(add(C(.5, .36, .07, 32), mat('#f4eee2'), x, y, z));
        tag(add(new THREE.TorusGeometry(.47, .018, 8, 40), mat('#4f7f8c'), x, y + .04, z)).rotation.x = Math.PI / 2;
        const DATES = {'بلح سيوي': '#8a4b25', 'بلح زغلول': '#a8272c', 'رطب سماني': '#e0b13c', 'بلح أمهات': '#6a3418', 'بلح برتمودا': '#b07a3c', 'تمر مجدول': '#4a2416' };
        const box = label => {
          const c = document.createElement('canvas'); c.width = 384; c.height = 288; const q = c.getContext('2d');
          q.fillStyle = '#f6ecd4'; q.fillRect(0, 0, 384, 288); q.strokeStyle = DATES[label]; q.lineWidth = 14; q.strokeRect(12, 12, 360, 264);
          q.textAlign = 'center'; q.direction = 'rtl'; q.fillStyle = '#3a2412'; q.font = 'bold 46px Cairo, Arial'; q.fillText(label, 192, 80);
          q.font = 'bold 34px Cairo, Arial'; q.fillText('بكل فخر صنع في مصر', 192, 150);
          q.strokeStyle = q.fillStyle = '#c1121f'; q.lineWidth = 6; q.strokeRect(122, 184, 140, 66); q.font = 'bold 42px Arial'; q.direction = 'ltr'; q.fillText('100%', 192, 232);
          const card = mat(DATES[label]), face = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), toneMapped: false });
          face.map.anisotropy = 4;
          const g = new THREE.Group(); g.position.set(x, y + .14, z); g.rotation.x = .42; tag({ userData: {} });
          W.add(g);
          const piece = (geo, m, px, py, pz) => { const o = tag(new THREE.Mesh(geo, m)); o.position.set(px, py, pz); g.add(o); };
          piece(B(.82, .05, .66), card, 0, -.08, 0);
          [-.39, .39].forEach(px => piece(B(.04, .17, .66), card, px, 0, 0)); [-.31, .31].forEach(pz => piece(B(.82, .17, .04), card, 0, 0, pz));
          for (let k = 0; k < 10; k++) { const d = tag(new THREE.Mesh(new THREE.SphereGeometry(.068, 12, 10), mat(DATES[label]))); d.position.set((k % 5 - 2) * .14, .02, k < 5 ? -.17 : -.03); d.scale.set(.9, .8, 1.35); g.add(d); }
          [-.355, .355].forEach(px => piece(B(.11, .02, .34), card, px, .095, -.13));
          piece(B(.82, .02, .05), card, 0, .095, -.305);
          piece(B(.82, .02, .34), [card, card, face, card, card, card], 0, .095, .16);
        };
        const sweet = { 'أم علي': ['#f0d9a8', 'bowl'], 'مهلبية': ['#fbf6ea', 'bowl'], 'بلح الشام': ['#c9802f', 'stick'], 'لقمة القاضي': ['#d99a3d', 'ball'], 'غريبة': ['#f3e2b8', 'ball'] }[name];
        if (sweet && sweet[1] === 'bowl') { tag(add(C(.3, .22, .2, 24), mat('#a9583a'), x, y + .13, z)); tag(add(C(.27, .27, .03, 24), mat(sweet[0]), x, y + .24, z)); for (let k = 0; k < 5; k++) tag(add(new THREE.SphereGeometry(.03, 8, 8), mat('#7f9a55'), x + Math.cos(k * 1.3) * .13, y + .27, z + Math.sin(k * 1.3) * .13)); }
        else if (sweet) for (let k = 0; k < 7; k++) { const an = k * .9, rr = k ? .22 : 0, o = tag(add(sweet[1] === 'stick' ? C(.06, .06, .24, 10) : new THREE.SphereGeometry(.1, 12, 10), mat(sweet[0]), x + Math.cos(an) * rr, y + .12, z + Math.sin(an) * rr)); if (sweet[1] === 'stick') o.rotation.z = Math.PI / 2; }
        else if (DATES[name]) box(name);
        else if (name === 'محشي') for (let k = 0; k < 7; k++) tag(add(C(.05, .05, .3, 8), mat('#5f7a46'), x - .27 + k * .09, y + .09, z)).rotation.x = Math.PI / 2;
        else if (name === 'بط') tag(add(new THREE.SphereGeometry(.24, 16, 12), mat('#a9632a'), x, y + .2, z)).scale.set(1.3, .75, 1);
        else if (name === 'رقاق باللحمة') for (let k = 0; k < 3; k++) tag(add(B(.5, .04, .36), mat(k % 2 ? '#d9a75c' : '#e8c27a'), x, y + .07 + k * .045, z)).rotation.y = k * .2;
        else if (name === 'بسبوسة' || name === 'بقلاوة') for (let k = 0; k < 4; k++) tag(add(B(.19, .1, .19), mat(name === 'بسبوسة' ? '#d8932f' : '#b9772a'), x + (k % 2 - .5) * .23, y + .1, z + (k > 1 ? .12 : -.12))).rotation.y = .78;
        else if (name === 'قطايف') [-.2, .04, .24].forEach((d, k) => { const q = tag(add(new THREE.SphereGeometry(.18, 20, 12, 0, Math.PI), mat('#c4853f'), x + d, y + .1, z + (k - 1) * .06)); q.scale.set(1, 1, .55); q.rotation.x = -1.2; });
        else if (name === 'خشاف وبلح سيوي') { tag(add(C(.3, .2, .16, 24), mat('#8a4a2a'), x, y + .1, z)); for (let k = 0; k < 9; k++) tag(add(new THREE.SphereGeometry(.075, 10, 10), mat(k % 3 ? '#5a2c1c' : '#d9933f'), x + Math.cos(k * 2.4) * .17 * (k % 2 + .5) / 1.5, y + .21, z + Math.sin(k * 2.4) * .17)).scale.y = .7; }
        else {
          tag(add(C(.34, .34, .15, 32), mat('#c98a35'), x, y + .11, z));
          for (let k = 0; k < 40; k++) tag(add(B(.11, .018, .018), mat(k % 2 ? '#e3ab52' : '#b9772a'), x + Math.cos(k * 2.4) * .3 * Math.sqrt(k / 40), y + .195, z + Math.sin(k * 2.4) * .3 * Math.sqrt(k / 40))).rotation.y = k;
          for (let k = 0; k < 8; k++) tag(add(new THREE.SphereGeometry(.028, 8, 8), mat('#7f9a55'), x + Math.cos(k) * .1, y + .22, z + Math.sin(k) * .1));
        }
      };
      const see = (c, o) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .1, metalness: .3 });
      const brass = new THREE.MeshStandardMaterial({ color: '#c9a35a', metalness: .65, roughness: .3, emissive: '#3a2a10' });
      const glass = (name, x, y, z, tag) => {
        tag(add(C(.21, .16, .6, 24), see('#eaf6ff', .28), x, y, z)); tag(add(C(.19, .15, .42, 24), name === 'سوبيا' ? new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#8a8a86', roughness: .5 }) : see(DRINKS[name] || '#dc8a6a', .9), x, y - .07, z));
        tag(add(new THREE.TorusGeometry(.21, .012, 8, 32), see('#ffffff', .8), x, y + .3, z)).rotation.x = Math.PI / 2;
        tag(add(C(.016, .016, .55, 8), mat('#c8776a'), x + .08, y + .34, z)).rotation.z = -.3;
      };
      const lantern = (g, x, y, z, s, tag) => {
        const col = GLOWS[g.lanternGlow] || '#e8c27a', m = see(col, .82), name = g.lanternShape || '';
        m.emissive.set(col); v.glow.push(m);
        const wood = name.includes('خشب'), moon = name.includes('هلال'), sides = wood ? 4 : 8;
        const part = (geo, mm, py) => tag(add(geo, mm, x, y + py * s, z));
        part(C(.27 * s, .2 * s, .56 * s, sides), m, 0);
        for (let i = 0; i < sides; i++) { const an = i / sides * Math.PI * 2; const rib = tag(add(C(.014 * s, .014 * s, .58 * s, 6), brass, x + Math.sin(an) * .24 * s, y, z + Math.cos(an) * .24 * s)); rib.rotation.set(-Math.cos(an) * .12, 0, Math.sin(an) * .12); }
        part(C(.3 * s, .3 * s, .05 * s, sides), brass, .3); part(C(.23 * s, .23 * s, .05 * s, sides), brass, -.3);
        part(new THREE.SphereGeometry(.25 * s, sides, 8, 0, Math.PI * 2, 0, Math.PI / 2), wood ? mat('#7a5232') : brass, .32);
        part(C(.02 * s, .07 * s, .14 * s, 8), brass, .62); part(new THREE.TorusGeometry(.08 * s, .016 * s, 8, 20), brass, .76);
        part(C(.14 * s, .2 * s, .12 * s, sides), brass, -.39);
        if (name.includes('بشمعة')) { part(C(.05 * s, .05 * s, .2 * s, 8), mat('#fff8ea', '#8a8270'), -.1); part(new THREE.ConeGeometry(.05 * s, .13 * s, 8), mat('#ffb347', '#ff8a1f'), .08); }
        if (moon) part(new THREE.TorusGeometry(.09 * s, .025 * s, 8, 20, 4.4), mat('#fff1c9', '#e8c27a'), .96);
      };
      v.close = scene === 'preview';
      v.inside = scene === 'balcony';
      if (v.inside) {
        W.children.slice().forEach(o => { if (!o.isLight) W.remove(o); });
        v.deco = new THREE.Group(); v.extra = new THREE.Group(); W.add(v.deco, v.extra);
        W.background = new THREE.Color('#1b2140');
        const wood = mat('#7a4e2e'), wood2 = mat('#5b3418'), rail = mat('#d8b27a');
        const into = (g, o, kind) => { g.add(o); if (kind) o.userData.kind = kind; return o; };
        // sky and street beyond the railing
        crescent(3, -3.4, 6.6, -7.5);
        for (let i = 0; i < 40; i++) add(new THREE.OctahedronGeometry(.06), mat('#fff', '#ffe9a8'), -11 + (i * 7.3) % 22, 3.5 + (i * 3.7) % 7, -9.5);
        for (let i = 0; i < 15; i++) { const x = -12 + i * 1.7, t = 3 + (i * 7 % 5) * .7; add(B(1.5, t + 4, .6), mat(i % 2 ? '#2b2f52' : '#343a60'), x, t / 2 - 2, -8); for (let k = 0; k < 8; k++) if ((i + k) % 3) add(B(.24, .3, .05), mat('#f3d9a0', '#c99a4a'), x - .35 + (k % 3) * .35, t - .5 - Math.floor(k / 3) * .6, -7.68); }
        const mx = add(C(.22, .3, 5, 10), mat('#3f456b'), 5, 2, -8.5); mx.position.y = 2.4; add(new THREE.ConeGeometry(.34, .9, 10), mat('#c9a35a', '#5a4418'), 5, 5.3, -8.5);
        // balcony floor tiles and the far railing
        for (let i = -6; i <= 6; i++) for (let k = 0; k < 6; k++) add(B(.98, .2, .98), mat((i + k) % 2 ? '#a9755a' : '#c39274'), i, -.1, -1.8 + k);
        for (let i = -17; i <= 17; i++) add(C(.06, .06, 1.35, 8), rail, i * .32, .68, -2.2);
        add(B(11.4, .18, .34), rail, 0, 1.42, -2.2);
        const bricks = (w, hh) => { const g = B(w, hh, .4), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * .625, uv.getY(i) * hh * .667); return g; };
        // the house: wall around the open door, both leaves swung outwards, indoor floor and rug
        [-1, 1].forEach(s => {
          add(bricks(8, 34), v.wall, s * 7.1, 17, 4); add(B(.22, 5.5, .55), wood2, s * 3.1, 2.75, 4);
          const leaf = new THREE.Group(); leaf.position.set(s * 3.05, 0, 3.8); leaf.rotation.y = s * 1.4; W.add(leaf);
          const panel = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); leaf.add(o); };
          panel(B(1.7, 4.9, .12), wood, -s * .85, 2.5, 0); for (let k = 0; k < 3; k++) panel(B(1.25, 1.2, .06), wood2, -s * .85, .95 + k * 1.5, .08);
          panel(new THREE.SphereGeometry(.08, 10, 10), mat('#d4a53a'), -s * 1.5, 2.3, .16);
        });
         
        add(B(22, .2, 9), mat('#6f4a36'), 0, -.14, 8.2); add(B(3.4, .04, 2.6), mat('#8e3f3a'), 0, 0, 6.2); add(B(2.8, .05, 2), mat('#d9b47a'), 0, 0, 6.2); add(B(2.4, .06, 1.6), mat('#3f6f78'), 0, 0, 6.2);
        // evening sitting: tea, backgammon, a cushioned bench and plants
        add(C(.65, .65, .08, 28), wood, 2.3, .75, -.5); add(C(.08, .12, .75, 10), wood2, 2.3, .36, -.5); add(B(.65, .06, .45), mat('#d9b47a'), 2.15, .83, -.5); add(C(.09, .07, .22, 14), mat('#a8502a'), 2.75, .9, -.4);
        add(B(1.4, .45, .8), mat('#8e3f3a'), -2.55, .28, -.5); add(B(1.4, .6, .22), mat('#3f6f78'), -2.55, .78, -.9);
        [-4.35, -3.75, 3.75, 4.35].forEach((x, i) => { add(C(.26, .18, .45, 14), mat('#b5785a'), x, .22, -1.6); for (let k = 0; k < 8; k++) add(new THREE.SphereGeometry(.17, 8, 8), mat(k % 2 ? '#5f8a68' : '#7ba37c'), x + Math.cos(k * 2.4) * .2, .65 + (k % 3) * .17 + (i % 2) * .12, -1.6 + Math.sin(k * 2.4) * .16); });
        // decoration chosen by the owner
        for (let i = 0; i < 19; i++) { const x = -4.5 + i * .5, y = 5.1 + x * x * .02, f = into(v.deco, new THREE.Mesh(new THREE.ConeGeometry(.17, .36, 3), mat(['#c8776a', '#7fa79b', '#d9b47a'][i % 3]))); f.position.set(x, y, -1.6); f.rotation.x = Math.PI; const l = into(v.extra, new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 10), mat('#f3d9a0', '#e8c27a')), 1); l.position.set(x, y, -1.6); }
        [-1.2, -.55, .05].forEach((x, i) => { const s = [.95, .8, .65][i]; lantern({ lanternShape: '', lanternGlow: ['ذهبي دافئ', 'أحمر خيامية', 'أخضر زمردي'][i] }, x, .45 * s, -1.4, s, m => { into(v.extra, m, 3); return m; }); });
        add(C(.02, .02, 11, 6), mat('#d9c7a0'), 0, 4.7, -1).rotation.z = Math.PI / 2;
        const grain = (base, line, brick, rx, ry) => {
          const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d');
          q.fillStyle = base; q.fillRect(0, 0, 128, 128); q.strokeStyle = line;
          if (brick) { q.lineWidth = 3; for (let y = 0; y <= 128; y += 16) { q.beginPath(); q.moveTo(0, y); q.lineTo(128, y); q.stroke(); for (let x = (y / 16 % 2) * 16; x < 128; x += 32) { q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + 16); q.stroke(); } } }
          else for (let i = 0; i < 60; i++) { q.lineWidth = .5 + i % 3; q.globalAlpha = .2 + (i % 4) * .1; q.beginPath(); const x = (i * 37) % 128; q.moveTo(x, 0); q.bezierCurveTo(x + 6, 40, x - 6, 90, x, 128); q.stroke(); }
          const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
          return t;
        };
        [[wood, grain('#8a5a36', '#4a2a14', false, 1, 1)], [wood2, grain('#643a1e', '#2e1808', false, 1, 1)], [rail, grain('#d8b27a', '#9a7040', false, 1, 1)], [v.wall, grain('#ffffff', '#b9b4ae', true, 1, 1)]].forEach(m => { m[0].map = m[1]; if (m[0] !== v.wall) m[0].color.set('#ffffff'); m[0].needsUpdate = true; });
        [-2.4, 2.4].forEach(x => { const l = new THREE.PointLight('#ffb866', .7, 8); l.position.set(x, 3.6, -.5); W.add(l); });
        gifts.slice(0, 12).forEach((g, n) => { const x = ((n % 6) - Math.min(gifts.length, 6) / 2 + .5) * .95, y = n < 6 ? 3.8 : 2.7; add(C(.012, .012, 4.7 - y - .45, 4), mat('#d9c7a0'), x, (4.7 + y + .45) / 2, -1); lantern(g, x, y, -1, 1, m => { m.userData.gift = g; return m; }); });
        if (gifts.length >= 3) { add(C(.14, .2, 1.1), mat('#222'), 1.1, .55, .7).rotation.z = 1.2; add(new THREE.TorusGeometry(.3, .08, 8, 24), mat('#6b3f1d'), 1.1, .32, .95); }
        shade(W);
        return;
      }
      if (v.close) {
        const g = gifts[0], keep = m => m; v.deco.visible = false; v.extra.visible = false;
        // the preview shows only this place's own colours
        v.food = g.mode === 'iftar';
        W.children.slice().forEach(o => { if (!o.isLight && o !== v.deco && o !== v.extra) W.remove(o); });
        v.wall.color.set(v.food ? '#5e2f36' : '#2c3358'); add(B(30, 20, .4), v.wall, 0, 3, -2.4);
        add(B(30, .2, 7), mat(v.food ? '#a87a52' : '#a9755a'), 0, v.food ? 1.46 : -.2, 1);
        if (g.mode !== 'iftar') lantern(g, g.mode === 'both' ? -1.1 : 0, 2.4, 1, 2, keep);
        if (g.mode !== 'lantern') { const x = g.mode === 'both' ? .9 : 0; dishOf(g.dish, x - .1, 1.6, 1.2, keep); glass(g.drink, x + .7, 1.9, 1, keep); }
        return;
      }
      if (!table) {
        // street: far buildings with lit windows, potted plants, a second string of small lanterns
        for (let i = 0; i < 9; i++) { const x = -6 + i * 1.5, t = 1.6 + (i * 7 % 5) * .45; add(B(1.3, t, .1), mat('#2b2f4a'), x, t / 2, -2.12); for (let k = 0; k < 3; k++) add(B(.18, .24, .05), mat('#f3d9a0', k % 2 ? '#e8c27a' : '#6b5a3a'), x - .3 + k * .3, t - .45, -2.04); }
        for (let i = 0; i < 27; i++) { const x = -5.2 + i * .4, col = ['#d9605a', '#e8c27a', '#6fb3a0', '#8496c4'][i % 4]; add(new THREE.SphereGeometry(.07, 8, 8), mat(col, col), x, 1.9 + x * x * .025, -1.7); }
        [-3.6, 3.6].forEach(x => add(B(1.3, 2.3, .05), pattern('#8e3f3a', 2, 3), x, 5.3, -1.5));
        add(C(.75, .75, .08, 28), mat('#8a5a3c'), 0, .75, 3.5); add(C(.08, .12, .75, 10), mat('#5b3418'), 0, .36, 3.5);
        add(B(.7, .06, .5), mat('#d9b47a'), -.12, .83, 3.5); for (let i = 0; i < 6; i++) add(B(.05, .02, .44), mat(i % 2 ? '#7d3f3a' : '#3f6f78'), -.37 + i * .1, .87, 3.5);
        add(C(.09, .07, .22, 14), mat('#a8502a'), .48, .9, 3.45);
        for (let i = 0; i < 3; i++) add(B(.09, .03, .18), mat('#f4eee2'), .3 + i * .12, .81, 3.95).rotation.y = i * .5;
        [-3.2, -2.5, 2.5, 3.2].forEach((x, i) => { add(C(.26, .18, .4, 14), mat('#b5785a'), x, .2, 2); for (let k = 0; k < 7; k++) add(new THREE.SphereGeometry(.17, 8, 8), mat(k % 2 ? '#5f8a68' : '#7ba37c'), x + Math.cos(k * 2.4) * .18, .55 + (k % 3) * .15 + (i % 2) * .1, 2 + Math.sin(k * 2.4) * .15); });
        for (let i = 0; i < 9; i++) { const x = -3.6 + i * .9, col = ['#c8776a', '#7fa79b', '#d9b47a'][i % 3]; add(C(.09, .07, .2, 6), mat(col, col), x, 5.45, -.6); add(new THREE.ConeGeometry(.11, .11, 6), mat('#b9975b'), x, 5.6, -.6); }
      } else if (scene === 'iftar') {
        add(C(3.05, 3.05, .02, 48), pattern('#7d3f3a', 5, 5), 0, 1.1, .8);
        const steel = new THREE.MeshStandardMaterial({ color: '#d9dde0', metalness: .8, roughness: .25 });
        for (let i = 0; i < 12; i++) {
          const an = (i + .5) / 12 * Math.PI * 2 + .3, set = new THREE.Group(); set.position.set(Math.cos(an) * 2.72, 1.14, .8 + Math.sin(an) * 2.72); set.rotation.y = Math.PI / 2 - an; W.add(set);
          const piece = (geo, x, z) => { const o = new THREE.Mesh(geo, steel); o.position.set(x, 0, z); set.add(o); };
          piece(B(.035, .015, .42), -.09, 0); piece(new THREE.SphereGeometry(.06, 10, 8), -.09, -.23);
          piece(B(.035, .015, .34), .09, .04); for (let k = -1; k <= 1; k++) piece(B(.012, .012, .14), .09 + k * .028, -.2);
        }
        const clear = o => new THREE.MeshStandardMaterial({ color: '#d8f0ff', transparent: true, opacity: o, roughness: .05, metalness: .4 });
        add(C(.24, .32, .7, 28), clear(.35), 0, 1.47, .8); add(C(.22, .3, .45, 28), new THREE.MeshStandardMaterial({ color: '#3fa9e0', emissive: '#14587f', transparent: true, opacity: .92, roughness: .1 }), 0, 1.35, .8); add(C(.215, .215, .012, 28), mat('#bfe8fb', '#5aa9d0'), 0, 1.58, .8); add(C(.13, .22, .22, 28), clear(.35), 0, 1.93, .8);
        add(new THREE.TorusGeometry(.14, .018, 8, 32), clear(.8), 0, 2.05, .8).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(.2, .025, 8, 20, Math.PI), clear(.7), .3, 1.58, .8).rotation.z = -Math.PI / 2;
        // cushions, hanging chandelier, pitchers and date bowls
        [[-3.9, 1.6], [3.9, 1.6], [-2.8, -1.2], [2.8, -1.2]].forEach((c, i) => { add(B(1.3, .45, .9), pattern(i % 2 ? '#3f6f78' : '#8e3f3a', 2, 1), c[0], .25, c[1]); add(B(1.3, .7, .25), pattern(i % 2 ? '#3f6f78' : '#8e3f3a', 2, 1), c[0], .75, c[1] - .4); });
        add(C(.02, .02, 2, 6), mat('#b9975b'), 0, 6, .6); add(new THREE.TorusGeometry(.9, .05, 8, 40), mat('#b9975b'), 0, 4.9, .6).rotation.x = Math.PI / 2;
        for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, x = Math.cos(an) * .9, z = .6 + Math.sin(an) * .9; add(new THREE.SphereGeometry(.13, 10, 10), v.lamp, x, 4.7, z); add(new THREE.ConeGeometry(.15, .18, 8), mat('#b9975b'), x, 4.9, z); }
      }
      floorSpots.forEach((f, i) => lantern({ lanternShape: '', lanternGlow: ['ذهبي دافئ', 'أحمر خيامية', 'أخضر زمردي'][i] }, f[0] * 1.2, .45 * f[1], 2.6, f[1], m => { v.extra.add(m); m.userData.kind = 3; return m; }));
      v.mains = new THREE.Group(); W.add(v.mains);
      const main = (bit, x, z, geo, col, sy) => { const plate = new THREE.Mesh(C(.3, .22, .06, 28), mat('#f4eee2')); plate.position.set(x, 1.14, z); const food = new THREE.Mesh(geo, mat(col)); food.position.set(x, 1.26, z); food.scale.y = sy || 1; [plate, food].forEach(o => { o.userData.bit = bit; o.visible = false; v.mains.add(o); }); };
      [[1, new THREE.TorusGeometry(.12, .055, 8, 20), '#5f7a46'], [2, new THREE.SphereGeometry(.18, 16, 12), '#a9632a', .7], [4, B(.32, .11, .25), '#d9a75c'], [8, new THREE.SphereGeometry(.17, 16, 12), '#b8712f', .75], [16, C(.2, .13, .14, 24), '#4d6b2f']].forEach((m, i) => { const an = i * Math.PI * .4 + 1.57; main(m[0], Math.cos(an) * .68, .8 + Math.sin(an) * .68, m[1], m[2], m[3]); });
      gifts.slice(0, 12).forEach((g, n) => {
        const tag = m => { m.userData.gift = g; return m; };
        if (table) {
          const an = n / 12 * Math.PI * 2 + .3, x = Math.cos(an) * 2.05, z = .8 + Math.sin(an) * 2.05;
          dishOf(g.dish, x, 1.14, z, tag); glass(g.drink, x * .62, 1.4, .8 + (z - .8) * .62, tag);
        } else {
          const x = ((n % 6) - Math.min(gifts.length, 6) / 2 + .5) * .95, y = n < 6 ? 3.7 : 2.3;
          add(C(.012, .012, 4.5 - y - .45, 4), mat('#d9c7a0'), x, (4.5 + y + .45) / 2, .4);
          lantern(g, x, y, .4, 1, tag);
        }
      });
      shade(W);
    }
    function paint(box, w, l) { const v = views.get(box); if (v) { v.wall.color.set((v.table ? ['#5e2f36', '#7a4a38', '#514636', '#5b3a52'] : WALLS)[w]); v.lamp.color.set(LAMPS[l]); v.lamp.emissive.set(LAMPS[l]); } }
    const audioEl = document.getElementById('bgAudio');
    function setSound(n) {
      const url = SOUNDS[n] ? SOUNDS[n].url : '';
      if (!url) { audioEl.pause(); audioEl.removeAttribute('src'); return; }
      if (audioEl.getAttribute('src') !== url) audioEl.src = url;
      audioEl.play().then(() => { state.audioOn = true; document.getElementById('audioIcon').textContent = '🔊'; }).catch(() => {
        // browsers block autoplay: start on the first touch
        document.addEventListener('pointerdown', () => setSound(n), { once: true });
      });
    }
    SOUNDS.forEach((x, n) => document.getElementById('dSound').add(new Option(x.name + (x.url || n === 3 ? '' : ' (قريباً)'), n)));
    function roles() {
      if (!state.balcony) return;
      const owner = !!state.balcony.isOwner, iftar = state.balcony.scenePref === 'iftar';
      const gift = document.getElementById('openGiftModalBtn');
      document.querySelector('.dock').style.display = owner ? '' : 'none';
      let sent = false; try { sent = !!localStorage.getItem('fanousak_sent_' + state.slug); } catch {}
      gift.style.display = owner || sent ? 'none' : '';
      let thanks = document.getElementById('sentNote');
      if (!thanks) { thanks = document.createElement('p'); thanks.id = 'sentNote'; thanks.className = 'patience'; document.getElementById('myStage').after(thanks); }
      thanks.textContent = iftar ? 'طبقك وعصيرك وصلوا على السفرة، شكراً ليك' : 'فانوسك اتعلق في البلكونة، شكراً ليك';
      thanks.hidden = owner || !sent;
      gift.className = 'big';
      gift.textContent = iftar ? 'حط حاجة على السفرة' : 'علّقلي فانوس';
      document.getElementById('myStage').after(gift);
      document.getElementById('balconyOwnerTitle').previousElementSibling.hidden = true;
      const word = iftar ? 'إعدادات وحفظ السفرة' : 'إعدادات وحفظ البلكونة';
      const sb = document.getElementById('openOwnerSettingsBtn');
      if (sb.dataset.word !== word) { sb.dataset.word = word; sb.textContent = word; }
      const nameEl = document.getElementById('balconyOwnerTitle');
      nameEl.dataset.scene = iftar ? 'iftar' : 'balcony';
      let invite = document.getElementById('inviteBtn');
      if (!invite) { invite = document.createElement('a'); invite.id = 'inviteBtn'; invite.href = '/'; invite.textContent = 'اعمل مكانك إنت كمان'; document.getElementById('balconySection').append(invite); }
      invite.style.display = owner ? 'none' : '';
    }
    function serve(box, bits) { const v = views.get(box); if (v && v.mains) v.mains.children.forEach(o => { o.visible = (Number(bits) & o.userData.bit) !== 0; }); }
    const mainsRow = document.createElement('div'); mainsRow.className = 'chips';
    const mainsLabel = document.createElement('p'); mainsLabel.className = 'chiplabel'; mainsLabel.textContent = 'أكلات السفرة (محل رمضان)';
    let mains = 0;
    [['محشي', 1], ['بط', 2], ['رقاق باللحمة', 4], ['فراخ', 8], ['ملوخية', 16]].forEach(m => {
      const c = document.createElement('button'); c.type = 'button'; c.className = 'extra'; c.textContent = m[0]; c.dataset.bit = m[1];
      c.onclick = () => { mains ^= m[1]; c.setAttribute('aria-pressed', String((mains & m[1]) !== 0)); serve(document.getElementById('myStage'), mains); window.saveDesign(); };
      mainsRow.append(c);
    });
    function visitorId() {
      let v = '';
      try { v = localStorage.getItem('fanousak_vid') || ''; } catch {}
      if (!v) { v = 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); try { localStorage.setItem('fanousak_vid', v); } catch {} }
      return v;
    }
    function cheer(gifts) {
      let box = document.getElementById('cheer');
      if (!box) { box = document.createElement('div'); box.id = 'cheer'; box.className = 'dock'; document.getElementById('myStage').after(box); }
      const owner = !!(state.balcony && state.balcony.isOwner);
      box.hidden = !owner || gifts.length > 0;
      if (box.hidden || box.dataset.done) return;
      box.dataset.done = '1';
      box.innerHTML = '<h3>مكانك منور ومستني أول ضيف</h3><p>رمضان لسه جاي، والحبايب بييجوا لما يعرفوا العنوان. ابعت لأقرب 3 ليك.</p><button type="button" class="big" id="cheerSend">ابعت العزومة على واتساب</button>';
      document.getElementById('cheerSend').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent('وحشتني، عملت مكاني لرمضان ومستنيك أول واحد ' + location.origin + '/h/' + state.slug));
    }
    function decorate(gifts) {
      setTimeout(() => { cheer(gifts); if (window.extras) window.extras(gifts); }, 0);
      roles();
      const d = ((state.balcony && state.balcony.design) || '0,0,0').split(',').map(Number);
      const box = document.getElementById('myStage');
      makeStage(box, state.balcony ? state.balcony.scenePref : 'balcony', gifts); paint(box, d[0], d[1]);
      ['dWall', 'dLamp', 'dSound', 'dDeco'].forEach((id, k) => document.getElementById(id).value = d[k] || 0);
      dress(box, d[3] || 0);
      mains = d[4] || 0; serve(box, mains);
      const table = !!(state.balcony && state.balcony.scenePref === 'iftar');
      mainsLabel.hidden = !table; mainsRow.style.display = table ? '' : 'none';
      mainsRow.querySelectorAll('button').forEach(c => c.setAttribute('aria-pressed', String((mains & c.dataset.bit) !== 0)));
      if (window.syncChips) window.syncChips();
      document.getElementById('customBar').classList.toggle('hidden', !(state.balcony && state.balcony.isOwner));
      setSound(d[2]);
    }
    function dress(box, n) { const v = views.get(box); if (!v) return; v.deco.visible = Number(n) === 0; v.extra.children.forEach(o => o.visible = o.userData.kind === Number(n)); }
    document.getElementById('dDeco').onchange = e => dress(document.getElementById('myStage'), e.target.value);
    const picked = () => ['dWall', 'dLamp', 'dSound', 'dDeco'].map(id => document.getElementById(id).value);
    ['dWall', 'dLamp', 'dSound'].forEach(id => document.getElementById(id).onchange = () => { const v = picked(); paint(document.getElementById('myStage'), v[0], v[1]); setSound(v[2]); });
    const bar = document.getElementById('customBar');
    document.getElementById('myStage').after(bar);
    const sync = () => bar.querySelectorAll('button[data-v]').forEach(x => x.setAttribute('aria-pressed', String(document.getElementById(x.parentElement.dataset.for).value === x.dataset.v)));
    bar.querySelectorAll('select').forEach(sel => {
      const row = document.createElement('div'); row.className = 'chips'; row.dataset.for = sel.id;
      [...sel.options].forEach(o => {
        const c = document.createElement('button'); c.type = 'button'; c.dataset.v = o.value; c.textContent = o.text;
        c.onclick = () => { sel.value = o.value; sel.onchange({ target: sel }); sync(); save(); };
        row.append(c);
      });
      const label = document.createElement('p'); label.className = 'chiplabel';
      label.textContent = { dWall: 'لون الحيطة', dLamp: 'لون النور', dSound: 'الصوت', dDeco: 'الزينة' }[sel.id];
      bar.append(label, row);
    });
    window.saveDesign = () => save();
    bar.append(mainsLabel, mainsRow);
    const saveBtn = document.getElementById('openOwnerSettingsBtn');
    saveBtn.className = 'big'; saveBtn.style.marginTop = '14px'; bar.append(saveBtn);
    let timer;
    function save() {
      const v = picked().concat(mains).join(','); state.balcony.design = v;
      clearTimeout(timer);
      timer = setTimeout(async () => {
        try { await api('/api/balconies/' + state.slug + '/settings', { method: 'PATCH', body: JSON.stringify({ design: v, scenePref: state.balcony.scenePref }) }); showToast('اتحفظ ✓'); }
        catch (e) { showToast('معرفناش نحفظ، جرّب تاني'); }
      }, 500);
    }
    document.getElementById('dDeco').onchange = e => dress(document.getElementById('myStage'), e.target.value);
    sync();
    window.syncChips = sync;
    if (!state.slug) setSound(0);

    // bottom sheets: share, settings, how
    const sheet = document.getElementById('sheet');
    document.body.append(sheet); // it must not sit inside a hidden section
    function openSheet(html) { sheet.innerHTML = html + '<button type="button" class="row" id="shClose">إغلاق</button>'; sheet.showModal(); document.getElementById('shClose').onclick = () => sheet.close(); }
    const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
    const pageUrl = () => location.origin + '/h/' + state.slug;
    on('shareBtn', () => {
      const c = document.querySelector('#myStage canvas');
      const iftar = state.balcony && state.balcony.scenePref === 'iftar';
      const line1 = iftar ? 'سفرتي ناقصها طبقك..' : 'بلكونتي ناقصها فانوسك..', line2 = 'سيبلي دعوة حلوة تتفتح مع المدفع';
      const card = document.createElement('canvas'); card.width = 720; card.height = 1280;
      const x = card.getContext('2d'); x.fillStyle = '#1c1e26'; x.fillRect(0, 0, 720, 1280);
      if (c) { const k = Math.max(720 / c.width, 820 / c.height), sw = 720 / k, sh = 820 / k; x.drawImage(c, (c.width - sw) / 2, (c.height - sh) / 2, sw, sh, 0, 0, 720, 820); }
      x.textAlign = 'center'; x.direction = 'rtl';
      x.fillStyle = '#e6c28f'; x.font = 'bold 68px Cairo, Arial'; const en = document.documentElement.lang === 'en';
      x.fillText(en ? (iftar ? 'Add to my table' : 'Hang me a lantern') : (iftar ? 'حط حاجة على سفرتي' : 'علّقلي فانوس'), 360, 930);
      x.fillStyle = '#f1ede6'; x.font = 'bold 38px Cairo, Arial'; x.fillText(en ? (iftar ? 'My table is missing your dish..' : 'My balcony is missing your lantern..') : line1, 360, 1020); x.fillText(en ? 'Leave me a sweet message for the cannon' : line2, 360, 1080);
      x.font = '24px monospace'; x.direction = 'ltr'; x.fillText(pageUrl().split('//')[1], 360, 1190);
      const img = card.toDataURL('image/png');
      openSheet('<h3>انشر رابط بلكونتك</h3><img id="shImg" alt="صورة مكانك"><button type="button" class="big" id="shGo">مشاركة</button><button type="button" class="row" id="shCopy">نسخ الرابط</button><a class="row" id="shSave" download="fanousak.png">حفظ الصورة</a>');
      document.getElementById('shImg').src = img; document.getElementById('shSave').href = img;
      on('shCopy', () => navigator.clipboard.writeText(pageUrl()).then(() => showToast('الرابط اتنسخ')));
      on('shGo', () => { const text = line1 + ' ' + line2 + ' 🌙 ' + pageUrl(); if (navigator.share) navigator.share({ text: text }).catch(() => {}); else window.open('https://wa.me/?text=' + encodeURIComponent(text)); });
    });
    on('setBtn', () => {
      if (!state.balcony || !state.balcony.isOwner) return showToast('الإعدادات لصاحب البلكونة بس');
      openSheet('<h3>بلكونتك</h3><input id="shName" maxlength="32" aria-label="اسم البلكونة"><button type="button" class="big" id="shRename">احفظ الاسم</button><button type="button" class="row" id="shWa">احفظها في واتسابك</button><button type="button" class="row" id="shOut">خروج من الجهاز</button><button type="button" class="row" id="shDel">حذف البلكونة وكل الفوانيس</button>');
      document.getElementById('shName').value = document.getElementById('balconyOwnerTitle').textContent;
      const leave = () => { Object.keys(localStorage).filter(k => k.includes(state.slug)).forEach(k => localStorage.removeItem(k)); location.href = '/'; };
      on('shRename', async () => { try { await api('/api/balconies/' + state.slug + '/settings', { method: 'PATCH', body: JSON.stringify({ ownerName: document.getElementById('shName').value }) }); location.reload(); } catch (e) { showToast('معرفناش نحفظ'); } });
      on('shWa', () => window.open('https://wa.me/?text=' + encodeURIComponent('رابطي السري، متبعتوش لحد: ' + pageUrl() + '#owner=' + state.ownerToken)));
      on('shOut', leave);
      let sure = false;
      on('shDel', async () => { if (!sure) { sure = true; document.getElementById('shDel').textContent = 'اضغط تاني للتأكيد، مفيش رجوع'; return; } try { await api('/api/balconies/' + state.slug, { method: 'DELETE' }); leave(); } catch (e) { showToast('معرفناش نحذف'); } });
    });
    on('saharyBtn', sahary);
    on('shopBtn', () => { if (state.balcony && state.balcony.isOwner) document.getElementById('customBar').scrollIntoView({ behavior: 'smooth' }); else showToast('المحل لصاحب البلكونة بس'); });


    // line icons instead of emojis, next to the label
    const PATHS = {
      lantern: 'M9 4h6M12 2v2M8 7h8l1.5 9h-11zM9 19h6M10 16l1-9M14 16l-1-9', share: 'M12 15V3M7 8l5-5 5 5M5 13v7h14v-7', gear: 'M12 9a3 3 0 100 6 3 3 0 000-6M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
      shop: 'M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M10 20v-6h4v6', help: 'M9 9a3 3 0 115 2c-1 1-2 1-2 3M12 18h.01', bell: 'M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4', menu: 'M4 6h16M4 12h16M4 18h16', sun: 'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2',
      sound: 'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 010 6', key: 'M8 11a4 4 0 100 8 4 4 0 000-8M11 12l8-8M16 7l3 3', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', save: 'M12 3v12M7 10l5 5 5-5M5 21h14', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', out: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9',
      cup: 'M7 5h10l-2 15H9zM8 10h8M14 5l2-3', chat: 'M4 5h16v11H9l-5 4z', close: 'M6 6l12 12M18 6L6 18', moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z', lock: 'M6 11h12v9H6zM9 11V8a3 3 0 016 0v3', spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z' };
    Object.assign(PATHS, { none: 'M12 3a9 9 0 100 18 9 9 0 000-18M5.6 5.6l12.8 12.8', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', palette: 'M12 3a9 9 0 100 18c2 0 2-2 1-3s0-2 2-2h3c2 0 3-1 3-3 0-6-4-10-9-10M7 11h.01M10 7h.01M15 7h.01', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-3 11v2h6v-2a6 6 0 00-3-11', flags: 'M2 5q10 5 20 0M5 6l2 6 2-5M11 8l1 6 2-6M17 7l1 6 2-7', pot: 'M9 3h6M10 3v3c-7 3-6 14 0 15h4c6-1 7-12 0-15V3', gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-6 0-4-6 0 0M12 7c6 0 4-6 0 0', plate: 'M12 4a8 8 0 100 16 8 8 0 000-16M12 8a4 4 0 100 8 4 4 0 000-8', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l4 2', star: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z' });
    const WORDS = [['ابعت العزومة','chat'],['من غير زينة','none'],['فوانيس أرضية','lantern'],['لون الحيطة','palette'],['لون النور','bulb'],['لون الإضاءة','bulb'],['شكل الفانوس','lantern'],['نوع الهدية','gift'],['مشروب','cup'],['طبق','plate'],['الزينة','flags'],['زينة','flags'],['فرع نور','bulb'],['زير','pot'],['ابتهال','sound'],['أناشيد','sound'],['تلاوة','sound'],['الصبر','clock'],['معمول','star'],['المسحراتي','moon'],['علّق الهدية','gift'],['حاجة على','gift'],['القائمة','menu'],['الجديد','bell'],['ازاي','help'],['إزاي','help'],['إعدادات','gear'],['عزومة','cup'],['محل','shop'],['مشاركة','share'],['انشر','share'],['واتساب','chat'],['نسخ','copy'],['صورة','save'],['خروج','out'],['حذف','trash'],['دخول','key'],['الصوت','sound'],['المظهر','sun'],['سفرة','cup'],['إغلاق','close'],['ليلي','moon'],['مقفول','lock'],['فانوس','lantern'],['بلكون','lantern'],['احفظ','save']];
    const EMOJI = ['☀️','🌙','🔊','🔇','🏮','✨','🥤','🔒','🎁','🎉','⏳','🎆','🌴','🍯','🍮','🥟','🍹','☪','✓','×','📤','📥','🔑','💬','🗑️','🚩','📋','⚙️','❓','📸','🤲','🔗','💾','🔈','🔉','️'];
    const icon = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + PATHS[n] + '"/></svg>';
    const LABELS = {};
    function themeLabel() {
      const light = document.documentElement.getAttribute('data-theme') === 'light', key = light + lang;
      if (themeBtn.dataset.state === key && themeBtn.querySelector('svg')) return;
      themeBtn.dataset.state = key;
      const word = lang === 'en' ? (light ? 'Light' : 'Dark') : (light ? 'فاتح' : 'داكن');
      themeBtn.innerHTML = icon(light ? 'sunny' : 'moon') + word;
      themeBtn.setAttribute('aria-label', word); themeBtn.title = word;
    }
    PATHS.mute = 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6';
    PATHS.sunny = 'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19';
    let lang = 'ar'; try { lang = localStorage.getItem('fanousak_lang') === 'en' ? 'en' : 'ar'; } catch {}
    if (lang === 'en') { document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr'; }
    function setPath(id, name) { const e = document.querySelector('#' + id + ' svg path'); if (e && e.getAttribute('d') !== PATHS[name]) e.setAttribute('d', PATHS[name]); }
    const EN = new Map([["دخول لبلكونتي","Log in to my place"],["إعدادات وحفظ البلكونة","Settings and save"],["إعدادات وحفظ السفرة","Settings and save"],["إزاي؟","How?"],["المظهر","Appearance"],["الجديد","What's new"],["القائمة","Menu"],["فانوسك","Fanousak"],["رمضان في مصر حاجه تانيه","Ramadan in Egypt is something else"],["نفس الشهر في كل مكان، بس في مصر ليه طعم ونور تاني خالص · رمضان في مصر حاجه تانيه والسر في التفاصيل.","The same month everywhere, but in Egypt it has its own flavour and light. The secret is in the details."],["الصبر على الفرحة حلو.. زي انتظار أذان المغرب في أول يوم صيام.","Waiting for joy is sweet, like waiting for the Maghrib call on the first day of fasting."],["معمول بروح مصرية.. وحب للتفاصيل الصغيرة","Made with an Egyptian spirit and love for little details"],["معمول بإيد ابن مصر","Made by a son of Egypt"],["فانوسك · مشروع رمضاني إسلامي بروح وطابع مصري","Fanousak · an Islamic Ramadan project with an Egyptian soul"],["افتح بلكونتك وخلي صحابك","Open your balcony and let friends"],["يعلّقولك فوانيس","hang lanterns for you"],["ابدأ عزومتك وقول لصحابك","Start your iftar invite and tell friends"],["ميدخلوش بإيديهم فاضيه","not to come empty-handed"],["اعمل رابط باسمك من غير إيميل، وصحابك يعلّقوا فوانيس أو يحطوا حلويات على سفرتك. الدعوات بتتفتح مع مدفع أول رمضان.","Make a link in your name, no email. Friends hang lanterns or add sweets to your table. Messages open with the first Ramadan cannon."],["لكل شخص مكان واحد، وتقدر تبدأ من جديد من «إعدادات».","One place each. You can start over from Settings."],["اعمل رابط خاص بيك باسمك في ثانية من غير تسجيل إيميل. صحابك هيعلّقوا فوانيس في بلكونتك او يحطوا مشروبات واطباق على سفرة فطارك، وكل الدعوات هتفضل مقفولة لحد مدفع مغرب أول يوم رمضان.","Create your own link in a second, no email needed. Friends hang lanterns on your balcony or put drinks and dishes on your iftar table. Messages stay locked until the Maghrib cannon on the first day of Ramadan."],["بلكونة وفوانيس","Balcony and lanterns"],["سفرة الفطار","Iftar table"],["ابدأ بالبلكونة","Start with the balcony"],["ابدأ بالعزومة","Start the invite"],["اكتب اسمك اللي هيظهر لأصحابك...","The name your friends will see..."],["ادخل مكاني","Go to my place"],["عندي مكان، دخّلني","I have a place, log me in"],["لكل شخص مكان واحد، وتقدر تبدأ من جديد من «إعدادات».","One place per person. Delete the old one in Settings to make a new one."],["افتح وانشر الرابط","Open and share your link"],["باسمك فقط، وبتاخد صورة ستوري جاهزة ورابط سحري لحفظ بلكونتك على واتساب.","Just your name. You get a story picture and a private link to save on WhatsApp."],["علّقلي فانوس + سفرة","Hang a lantern or set the table"],["الزائر يختار الفانوس والإضاءة والمشروب (كوكتيل/سوبيا/قمر الدين) ويكتب دعوته.","Visitors pick a lantern, light and drink, then write a message."],["المفاجأة وقت المدفع","The surprise comes with the cannon"],["الدعوات لا تُعرض أبداً قبل مغرب أول يوم رمضان بتوقيت القاهرة (تحقق من السيرفر).","Messages are never shown before Maghrib of 1 Ramadan, Cairo time."],["انشر رابط بلكونتك","Share my link"],["إعدادات","Settings"],["محل رمضان","Ramadan shop"],["المسحراتي","Mesaharati"],["ازاي؟","How?"],["علّقلي فانوس","Hang me a lantern"],["حط حاجة على السفرة","Put something on the table"],["اعمل مكانك إنت كمان","Make your own place"],["فانوسك · بلكونة الفوانيس","Fanousak · Lantern balcony"],["فانوسك · سفرة الإفطار","Fanousak · Iftar table"],["الدعوات بتتفتح تلقائي مع مدفع مغرب أول يوم رمضان بتوقيت القاهرة.","Messages open automatically with the Maghrib cannon on 1 Ramadan, Cairo time."],["متبقي على فتح الفوانيس مع مدفع أول يوم رمضان:","Time left until the lanterns open:"],["يوم","Days"],["ساعة","Hours"],["دقيقة","Minutes"],["ثانية","Seconds"],["الهدايا والدعوات (","Gifts and messages ("],["تحديث","Refresh"],["لسه محدش علّق فانوس هنا","No one has hung a lantern yet"],["كن أول واحد يعلّق فانوس أو يشارك الرابط مع أصحابه!","Be the first, or share the link with friends!"],["لون الحيطة","Wall colour"],["لون النور","Light colour"],["الصوت","Sound"],["الزينة","Decoration"],["الأساسي","Classic"],["طوبي","Brick"],["مريمية","Sage"],["موف","Mauve"],["نور دهبي","Gold light"],["أحمر","Red"],["تركواز","Turquoise"],["أبيض","White"],["زينة ورق","Paper bunting"],["فرع نور","String lights"],["فوانيس أرضية","Floor lanterns"],["من غير زينة","None"],["ابتهال (قريباً)","Ibtihal (soon)"],["أناشيد (قريباً)","Anasheed (soon)"],["تلاوة هادئة (قريباً)","Quran recitation (soon)"],["بدون صوت","No sound"],["اتحفظ ✓","Saved ✓"],["اختار نوع الهدية:","Choose the gift:"],["شكل الفانوس:","Lantern shape:"],["صاج ملوّن","Painted tin"],["خشب أرابيسك","Arabesque wood"],["هلال","Crescent"],["صاج قديم بشمعة","Old tin with candle"],["لون الإضاءة:","Light colour:"],["ذهبي دافئ","Warm gold"],["أخضر زمردي","Emerald"],["أزرق نيلي","Indigo"],["أحمر خيامية","Khayamiya red"],["مشروب على السفرة:","Drink:"],["كوكتيل مصري","Egyptian cocktail"],["عصير كوكتيل مصري","Egyptian cocktail"],["سوبيا","Sobia"],["قمر الدين","Qamar al-din"],["تمر هندي","Tamarind"],["كركديه","Hibiscus"],["عرقسوس","Liquorice"],["طبق حلو:","Dish:"],["كنافة","Kunafa"],["قطايف","Qatayef"],["محشي","Mahshi"],["فراخ","Chicken"],["ملوخية","Molokhia"],["أكلات السفرة (محل رمضان)","Table dishes (Ramadan shop)"],["بط","Duck"],["رقاق باللحمة","Meat roqaq"],["بسبوسة","Basbousa"],["بقلاوة","Baklava"],["ابدأ مكانك","Start my place"],["انشر","Share"],["الهدايا","Gifts"],["الديكور","Decor"],["المزيد","More"],["ابعت هدية","Send a gift"],["سلّم من بعيد","Say hello"],["ابعت السلام","Send hello"],["هدية ترحيب من فانوسك: رمضان كريم، ومكانك منور بيك قبل أي حد.","A welcome gift from Fanousak: Ramadan Kareem, your place already shines with you."],["ذكّر صحابك","Remind friends"],["🔐 إعدادات وحفظ البلكونة","Settings and save"],["البلكونة","Balcony"],["✓ أنت صاحب البلكونة","You own this place"],["فانوسك · علّقلي فانوس في بلكونة","Fanousak · Lantern balcony"],["+ علّقلي فانوس / حط على السفرة","Send a gift"],["مشاركة الرابط","Share link"],["ليلي / نهاري","Dark / Light"],["بلكونة / سفرة","Balcony / Table"],["مقفول / مفتوح","Locked / Open"],["افتح بلكونتي دلوقتي","Open my balcony now"],["افتح سفرتي دلوقتي","Open my table now"],["الاتنين مع بعض","Both"],["فانوس بس","Lantern only"],["سفرة الفطار بس","Iftar only"],["كل سنة وإنت طيب، وابعد عني قبل المغرب","Happy Ramadan, and keep away from me before Maghrib"],["اللهم إني صايم، متكلمنيش غير بعد الكنافة","I'm fasting, talk to me after the kunafa"],["رمضان في مصر حاجة تانية، وإنت كمان","Ramadan in Egypt is something else, and so are you"],["ينعاد عليك بالخير واليمن والبركات","Wishing you many blessed returns"],["الفطار عندك النهارده، ومفيش اعتذار","Iftar is at yours today, no excuses"],["تقبل الله منا ومنكم، ومتنساش تعزمني","May God accept our fast, and don't forget to invite me"],["مكانك منور ومستني أول ضيف","Your place is lit and waiting for its first guest"],["رمضان لسه جاي، والحبايب بييجوا لما يعرفوا العنوان. ابعت لأقرب 3 ليك.","Ramadan is still coming, and friends arrive once they know the address. Send it to your closest three."],["ابعت العزومة على واتساب","Send the invite on WhatsApp"],["اكتب الاسم اللي تحبه","Type any name"],["حط كلمة سر (عشان تدخل من أي موبايل):","Set a password to log in from any phone:"],["حفظ كلمة السر","Save password"],["الاسترجاع عن طريق صديقين:","Recovery through two friends:"],["إنشاء رابط تأكيد للأصحاب","Create a friends link"],["6 خانات على الأقل","At least 6 characters"],["فانوس صاج ملوّن","Painted tin lantern"],["مقفولة 🔒","Locked"],["••••••• الدعوة مخفية لحد مدفع أول يوم رمضان •••••••","••••••• Hidden until the first Ramadan cannon •••••••"],["سفرتك","Your table"],["☆ هدية واحدة لكل زائر، وعلب تمر بشباك، وأزرار أخف.","☆ One gift per visitor, date boxes with a window, lighter buttons."],["☆ علب تمر مصرية، وحلويات جديدة، وأكلات السفرة في محل رمضان.","☆ Egyptian date boxes, new sweets and shop dishes."],["☆ المكان بيبدأ فاضي لحد ما صحابك يملوه، وأنواع تمر وبلح مصري.","☆ Places start empty, with more Egyptian dates."],["☆ فوانيس أرضية، ورجوع تلقائي بعد حفظ كلمة السر.","☆ Floor lanterns, and the window closes after saving a password."],["☆ باب بلكونة أوسع، ومجسمات بظلال وخامات أقرب للحقيقة.","☆ A wider balcony door with shadows and textures."],["☆ ادخل البلكونة من باب البيت، وحرّك بصباع واحد، ومسحراتي بأي اسم.","☆ Step out to the balcony, drag to look, name any mesaharati call."],["☆ كبّر وصغّر المكان بصباعين، وغيّر اللغة فوراً، ورموز جديدة.","☆ Pinch to zoom, instant language switch, new icons."],["☆ زرار لغة إنجليزي، وزرار صوت فوق، وكارت مشاركة جديد.","☆ English button, sound button and a new share card."],["☆ المسحراتي باسمك، ولحظة المدفع، وأكلات وتهاني جديدة.","☆ Mesaharati, the cannon moment, new food and greetings."],["☆ رمضان مصري أكتر: سفرة بالمحشي والملوخية والرقاق، وعرقسوس، وخيامية وحبال نور.","☆ A more Egyptian Ramadan: food, drinks and street lights."],["☆ ثيمين منفصلين: بلكونة الفوانيس وسفرة الإفطار، بمعاينة قبل الاختيار.","☆ Two separate themes with a preview."],["☆ مجسمات 3D بتفاصيل أكتر للفوانيس والأكل والمشروبات.","☆ More detailed 3D lanterns, food and drinks."],["☆ الاختيار بيظهر قدامك فوراً وبيتحفظ لوحده.","☆ Choices show instantly and save themselves."],["انشر رابط سفرتك","Share my table"],["حذف السفرة وكل الأطباق","Delete table and all dishes"],["متبقي على فتح الدعوات مع مدفع أول يوم رمضان:","Time left until messages open:"],["لسه محدش حط طبق هنا","No one has put a dish here yet"],["كن أول واحد يحط طبق أو يشارك الرابط مع أصحابه!","Be the first, or share the link with friends!"],["حط على سفرتي","Put something on my table"],["الزائر يختار الطبق الحلو والمشروب ويكتب دعوته.","Visitors pick a sweet and a drink, then write a message."],["طبقك وصل على السفرة","Your dish is on the table"],["حط الطبق على السفرة","Send the dish"],["طبقك وعصيرك وصلوا على السفرة، شكراً ليك","Your dish and drink are on the table, thank you"],["فانوسك اتعلق في البلكونة، شكراً ليك","Your lantern is up, thank you"],["أم علي","Om Ali"],["بلح الشام","Balah el-sham"],["لقمة القاضي","Luqmat al-qadi"],["مهلبية","Mahalabia"],["غريبة","Ghorayeba"],["بلح سيوي","Siwa dates"],["بلح زغلول","Zaghloul dates"],["رطب سماني","Samany rutab"],["بلح أمهات","Amhat dates"],["بلح برتمودا","Bartamuda dates"],["تمر مجدول","Medjool dates"],["خشاف وبلح","Khoshaf and dates"],["اسمك","Your name"],["اكتب دعوتك أو تهنئتك الرمضانية...","Write your Ramadan greeting..."],["علّق الهدية دلوقتي","Send the gift"],["تم تعليق فانوسك بنجاح","Your gift is up"],["إغلاق","Close"],["مشاركة","Share"],["نسخ الرابط","Copy link"],["حفظ الصورة","Save picture"],["الرابط اتنسخ","Link copied"],["بلكونتك","Your place"],["احفظ الاسم","Save name"],["احفظها في واتسابك","Save to my WhatsApp"],["خروج من الجهاز","Log out of this device"],["حذف البلكونة وكل الفوانيس","Delete place and all gifts"],["اضغط تاني للتأكيد، مفيش رجوع","Tap again to confirm, no undo"],["أماكنك","Your places"],["ابعتها واتساب","Send on WhatsApp"],["ادخل لبلكونتك","Log in"],["الصق رابط مكانك هنا","Paste your link here"],["كلمة السر أو الرمز الاحتياطي (FNS-...)","Password or backup code (FNS-...)"],["دخول","Log in"],["إزاي فانوسك شغال؟","How does Fanousak work?"],["١. افتح بلكونتك:","1. Open your balcony:"],["باسمك فقط من غير إيميل أو تسجيل معقّد.","Just your name, no email or sign-up."],["٢. علّقلي فانوس:","2. Hang a lantern:"],["صحابك يختاروا فانوس للبلكونة او مشروب وطبق مصري اصيل تفطر بيهم على سفرة الفطار، ويكتبوا رسالة او دعوة.","Friends pick a lantern for your balcony, or an Egyptian drink and dish for your table, and write a message."],["٣. لحظة المدفع:","3. The cannon moment:"],["السيرفر بيخفي الرسائل تلقائياً لحد مغرب أول يوم رمضان بتوقيت القاهرة.","The server hides messages until Maghrib of 1 Ramadan, Cairo time."],["بلاغ","Report"],["حذف","Delete"],["الرمز الاحتياطي (يظهر مرة واحدة)","Backup code (shown once)"],["احتفظ بالرمز الاحتياطي أو ابعته لنفسك على واتساب عشان تقدر تدخل من أي موبايل:","Keep this code or send it to yourself so you can log in from any phone:"],["احفظ الرابط السري في واتسابي","Save the private link to my WhatsApp"],["ادخل بلكونتي دلوقتي ←","Go to my place →"],["مبروك! بلكونتك جاهزة","Your place is ready"],["اكتب اسمك الأول","Write your name first"]]);
    const bare = s => EMOJI.reduce((a, e) => a.split(e).join(''), s).trim();
    [...EN].forEach(([k, v]) => { if (!EN.has(bare(k))) EN.set(bare(k), v); });
    function english() {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
      while ((t = walk.nextNode())) {
        if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(t.parentElement.tagName)) continue;
        const k = bare(t.nodeValue); if (!k) continue;
        let v = EN.get(k);
        if (!v && k.startsWith('عدّوا على مكانك:')) v = 'Visits to your place: ' + k.split(':')[1].trim();
        if (!v && k.startsWith('اصحى يا ')) v = 'Wake up, ' + k.slice(8).split(' ووحّد')[0] + ', and praise God. Ramadan Kareem';
        if (!v && k.includes(' · ')) { const parts = k.split(' · ').map(x => EN.get(x)); if (parts.every(Boolean)) v = parts.join(' · '); }
        if (!v && k.includes('لما يوصلك')) v = 'Get 3 gifts and the Iftar cannon appears in your place';
        if (!v && k.includes('مدفع الإفطار ظهر')) v = 'The Iftar cannon is in your place';
        if (v) { t._ar = t.nodeValue; t._en = v; t.nodeValue = v; }
      }
      document.querySelectorAll('[placeholder]').forEach(e => { const v = EN.get(bare(e.placeholder)); if (v) { e.dataset.ar = e.placeholder; e.placeholder = v; } });
    }
    function arabic() {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
      while ((t = walk.nextNode())) if (t._ar !== undefined && t.nodeValue === t._en) t.nodeValue = t._ar;
      document.querySelectorAll('[data-ar]').forEach(e => { e.placeholder = e.dataset.ar; });
    }
    function setLang(next) {
      lang = next; try { localStorage.setItem('fanousak_lang', lang); } catch {}
      document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
      document.getElementById('langBtn').innerHTML = icon('globe') + (lang === 'en' ? 'عربي' : 'English');
      if (lang === 'ar') arabic();
      iconize();
    }
    const SOFRA = [["انشر رابط بلكونتك","انشر رابط سفرتك"],["حذف البلكونة وكل الفوانيس","حذف السفرة وكل الأطباق"],["بلكونتك","سفرتك"],["بلكونتي","سفرتي"],["إعدادات وحفظ البلكونة","إعدادات وحفظ السفرة"],["لما يوصلك 3 فوانيس","لما يوصلك 3 أطباق"],["متبقي على فتح الفوانيس مع مدفع أول يوم رمضان:","متبقي على فتح الدعوات مع مدفع أول يوم رمضان:"],["لسه محدش علّق فانوس هنا","لسه محدش حط طبق هنا"],["كن أول واحد يعلّق فانوس أو يشارك الرابط مع أصحابه!","كن أول واحد يحط طبق أو يشارك الرابط مع أصحابه!"],["علّقلي فانوس + سفرة","حط على سفرتي"],["الزائر يختار الفانوس والإضاءة والمشروب (كوكتيل/سوبيا/قمر الدين) ويكتب دعوته.","الزائر يختار الطبق الحلو والمشروب ويكتب دعوته."],["تم تعليق فانوسك بنجاح","طبقك وصل على السفرة"],["علّق الهدية دلوقتي","حط الطبق على السفرة"]];
    function themeWords() {
      const iftar = (state.balcony ? state.balcony.scenePref : state.scenePref) === 'iftar';
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
      while ((t = walk.nextNode())) {
        if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(t.parentElement.tagName) || t.parentElement.closest('.pref-btn, #giftsGrid p, #myPlaces')) continue;
        if (!iftar) { if (t._b !== undefined && t.nodeValue === t._s) t.nodeValue = t._b; continue; }
        let v = t.nodeValue; SOFRA.forEach(x => { if (v.includes(x[0])) v = v.split(x[0]).join(x[1]); });
        if (v !== t.nodeValue) { t._b = t.nodeValue; t._s = v; t.nodeValue = v; }
      }
    }
    function iconize() {
      themeLabel();
      document.querySelectorAll('button, a, h1, h2, h3, label, .chiplabel, .patience, footer, #goalText, #cdStatus, header div').forEach(el => {
        if (el.closest('header') && el.matches('div, h1, a')) return;
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t, had = '';
        while ((t = walk.nextNode())) { let s = t.nodeValue; EMOJI.forEach(e => { if (s.includes(e)) { had += e; s = s.split(e).join(''); } }); if (s !== t.nodeValue) t.nodeValue = s; }
        if (LABELS[el.id] && !el.dataset.labelled) { el.dataset.labelled = '1'; el.append(LABELS[el.id]); }
        if (el.querySelector('svg.ic')) return;
        const text = el.textContent, hit = WORDS.find(w => text.includes(w[0]));
        const name = hit ? hit[1] : had.includes('×') ? 'close' : had.includes('🏮') ? 'lantern' : el.matches('h1, h2, h3') && text.trim() ? 'spark' : '';
        if (name) el.insertAdjacentHTML('afterbegin', icon(name));
      });
      if (!audioBtn.querySelector('svg.ic')) audioBtn.insertAdjacentHTML('afterbegin', icon('mute'));
      setPath('audioToggleBtn', state.audioOn ? 'sound' : 'mute');
      themeWords();
      if (lang === 'en') english();
    }
    document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24"><stop offset="0" style="stop-color:var(--gold1)"/><stop offset="1" style="stop-color:var(--gold2)"/></linearGradient></svg>');
    // header: only "news" and "menu"
    const audioBtn = document.getElementById('audioToggleBtn'), tools = audioBtn.parentElement;
    const panel = document.createElement('div'); panel.id = 'menuPanel'; panel.hidden = true;
    ['openLoginBtn', 'openHelpBtn', 'themeToggleBtn'].forEach(id => panel.append(document.getElementById(id)));
    tools.innerHTML = '<button type="button" class="hbtn" id="newsBtn">الجديد<span class="dot" id="newsDot"></span></button><button type="button" class="hbtn" id="menuBtn" aria-expanded="false">القائمة</button><button type="button" class="hbtn" id="langBtn"></button>';
    audioBtn.className = 'hbtn'; audioBtn.setAttribute('aria-label', 'الصوت'); tools.append(audioBtn);
    document.querySelector('header').append(panel);
    const showMenu = open => { panel.hidden = !open; document.getElementById('menuBtn').setAttribute('aria-expanded', String(open)); };
    on('menuBtn', () => showMenu(panel.hidden));
    document.addEventListener('click', e => { if (!e.target.closest('#menuBtn')) showMenu(false); });
    const NEWS = '3.7';
    try { document.getElementById('newsDot').hidden = localStorage.getItem('fanousak_news') === NEWS; } catch {}
    on('newsBtn', () => { openSheet('<h3>الجديد</h3><p>☆ هدية واحدة لكل زائر، وعلب تمر بشباك، وأزرار أخف.</p><p>☆ علب تمر مصرية، وحلويات جديدة، وأكلات السفرة في محل رمضان.</p><p>☆ المكان بيبدأ فاضي لحد ما صحابك يملوه، وأنواع تمر وبلح مصري.</p><p>☆ فوانيس أرضية، ورجوع تلقائي بعد حفظ كلمة السر.</p><p>☆ باب بلكونة أوسع، ومجسمات بظلال وخامات أقرب للحقيقة.</p><p>☆ ادخل البلكونة من باب البيت، وحرّك بصباع واحد، ومسحراتي بأي اسم.</p><p>☆ كبّر وصغّر المكان بصباعين، وغيّر اللغة فوراً، ورموز جديدة.</p><p>☆ زرار لغة إنجليزي، وزرار صوت فوق، وكارت مشاركة جديد.</p><p>☆ المسحراتي باسمك، ولحظة المدفع، وأكلات وتهاني جديدة.</p><p>☆ رمضان مصري أكتر: سفرة بالمحشي والملوخية والرقاق، وعرقسوس، وخيامية وحبال نور.</p><p>☆ ثيمين منفصلين: بلكونة الفوانيس وسفرة الإفطار، بمعاينة قبل الاختيار.</p><p>☆ مجسمات 3D بتفاصيل أكتر للفوانيس والأكل والمشروبات.</p><p>☆ الاختيار بيظهر قدامك فوراً وبيتحفظ لوحده.</p>'); document.getElementById('newsDot').hidden = true; try { localStorage.setItem('fanousak_news', NEWS); } catch {} });
        on('langBtn', () => { setLang(lang === 'en' ? 'ar' : 'en'); if (window.extras) window.extras(state.lastGifts || []); });
    themeBtn.addEventListener('click', iconize);
    setLang(lang);
    new MutationObserver(iconize).observe(document.body, { childList: true, subtree: true, characterData: true });

    // home: preview both themes, then create; saved places open with one tap
    if (!state.slug) {
      const demo = document.getElementById('demoStage');
      const names = ['منى', 'أحمد', 'سارة', 'عمر', 'ليلى', 'يوسف'];
      const sample = [];
      const prefs = [...document.querySelectorAll('.pref-btn')];
      const pick = s => {
        state.scenePref = s; makeStage(demo, s, sample); dress(demo, 0);
        prefs.forEach(x => x.classList.toggle('active', x.dataset.pref === s));
        if (title.dataset.s !== s) { title.dataset.s = s; title.innerHTML = s === 'iftar' ? 'ابدأ عزومتك وقول لصحابك<br /><span class="text-amber-400">ميدخلوش بإيديهم فاضيه</span>' : balconyTitle; }
        document.getElementById('createBalconyBtn').textContent = s === 'iftar' ? 'ابدأ بالعزومة' : 'ابدأ بالبلكونة';
      };
      demo.after(prefs[0].parentElement);
      prefs[0].parentElement.style.margin = '10px 0';
      const title = document.querySelector('#landingSection h1'), balconyTitle = title.innerHTML;
      prefs.forEach(x => x.onclick = () => pick(x.dataset.pref));
      pick('balcony');
      let mine = [];
      try { mine = Object.keys(localStorage).filter(k => k.startsWith('fanousak_owner_') && localStorage.getItem(k)).map(k => k.slice(15)); } catch {}
      const createBox = document.getElementById('newOwnerName').parentElement;
      // drop places that were deleted, so a new one can be created
      mine.forEach(async slug => {
        const res = await fetch('/api/balconies/' + slug).catch(() => null);
        if (res && res.status === 404) { localStorage.removeItem('fanousak_owner_' + slug); location.reload(); }
      });
      if (mine.length) {
        createBox.style.display = 'none';
        const note = document.createElement('p'); note.textContent = 'لكل شخص مكان واحد، وتقدر تبدأ من جديد من «إعدادات».';
        createBox.after(note);
        const b = document.createElement('button'); b.type = 'button'; b.className = 'mine'; b.style.width = '100%'; b.textContent = 'ادخل مكاني';
        b.onclick = () => {
          if (mine.length === 1) { location.href = '/h/' + encodeURIComponent(mine[0]); return; }
          openSheet('<h3>أماكنك</h3><div id="myPlaces"></div>');
          mine.forEach(async slug => {
            try {
              const d = await api('/api/balconies/' + slug);
              const a = document.createElement('a'); a.className = 'mine'; a.href = '/h/' + encodeURIComponent(slug);
              a.textContent = (d.scenePref === 'iftar' ? 'سفرة ' : 'بلكونة ') + d.ownerName;
              document.getElementById('myPlaces').append(a);
            } catch (e) {}
          });
        };
        demo.before(b);
      }
      if (!mine.length) { const b = document.createElement('button'); b.type = 'button'; b.className = 'mine'; b.style.width = '100%'; b.textContent = 'عندي مكان، دخّلني'; b.onclick = () => document.getElementById('openLoginBtn').click(); demo.before(b); }
    }

    // put the vocal call with drum file link here
    const SAHARY_URL = '';
    function sahary() {
      openSheet('<h3>المسحراتي</h3><input id="shSaharyName" maxlength="30" placeholder="اكتب الاسم اللي تحبه" aria-label="الاسم"><p id="shCall"></p><button type="button" class="big" id="shCallSend">ابعتها واتساب</button>');
      const input = document.getElementById('shSaharyName');
      input.value = document.getElementById('balconyOwnerTitle').textContent.trim();
      let call = '';
      const write = () => { call = 'اصحى يا ' + (input.value.trim() || 'نايم') + ' ووحّد الدايم، رمضان كريم'; document.getElementById('shCall').textContent = call; };
      input.oninput = write; write();
      if (SAHARY_URL) new Audio(SAHARY_URL).play().catch(() => {});
      on('shCallSend', () => window.open('https://wa.me/?text=' + encodeURIComponent(call + ' ' + pageUrl())));
    }
    function boom() {
      const f = document.createElement('div'); f.className = 'boom'; f.textContent = 'مدفع الإفطار... اضرب! رمضان كريم';
      document.body.append(f); setTimeout(() => f.remove(), 4500);
    }
    let left = null;
    setInterval(() => {
      if (!state.balcony || !state.unlockAtMs) return;
      const ms = state.unlockAtMs - Date.now() - (state.serverOffsetMs || 0) * 1;
      document.getElementById('cdStatus').parentElement.classList.toggle('soon', ms > 0 && ms < 600000);
      if (left > 0 && ms <= 0) boom();
      left = ms;
    }, 1000);

    const patience = document.createElement('p'); patience.className = 'patience'; patience.textContent = 'الصبر على الفرحة حلو.. زي انتظار أذان المغرب في أول يوم صيام.';
    document.getElementById('cdStatus').parentElement.append(patience);
    setInterval(() => { patience.hidden = !!state.isUnlocked; }, 1000);

    const main = document.querySelector('main'), world = document.createElement('div');
    world.id = 'world'; main.before(world);
    world.append(document.getElementById(state.slug ? 'myStage' : 'demoStage'));
    const nav = document.createElement('nav'); nav.id = 'appNav'; document.body.append(nav);
    main.append(document.querySelector('footer') || '');
    let openTab = '';
    function show(tab) {
      openTab = openTab === tab ? '' : tab;
      main.className = openTab ? 'open t-' + openTab : '';
      nav.querySelectorAll('[data-open]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.open === openTab)));
    }
    function navButton(text, tab, fn, big) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (big) b.className = 'big';
      if (tab) b.dataset.open = tab;
      b.onclick = () => (fn ? fn() : show(tab)); nav.append(b); return b;
    }
    const mark = (el, tab) => { if (el) el.dataset.tab = tab; };
    const click = id => () => document.getElementById(id).click();
    world.addEventListener('pointerdown', () => { if (openTab) show(openTab); });
    if (!state.slug) {
      mark(document.getElementById('landingSection'), 'start'); mark(document.querySelector('footer'), 'start');
      const prefRow = document.querySelector('.pref-btn').parentElement; nav.append(prefRow);
      navButton('ابدأ مكانك', 'start', null, true);
    }
    let navRole = '';
    function layout() {
      if (!state.slug || !state.balcony) return;
      const owner = !!state.balcony.isOwner;
      mark(document.getElementById('giftsGrid').parentElement, 'gifts');
      mark(document.getElementById('customBar'), 'decor');
      mark(document.getElementById('cdStatus').parentElement.parentElement, 'more');
      document.getElementById('ownerBadge').parentElement.style.display = 'none';
      mark(document.getElementById('balconyOwnerTitle').parentElement.parentElement, 'more');
      const name = document.getElementById('balconyOwnerTitle');
      let tag = document.getElementById('worldTitle');
      if (!tag) { tag = document.createElement('div'); tag.id = 'worldTitle'; document.body.append(tag); }
      const words = (state.balcony.scenePref === 'iftar' ? ['سفرة فطار ', 'Iftar table of '] : ['بلكونة فوانيس ', 'Lantern balcony of '])[document.documentElement.lang === 'en' ? 1 : 0];
      const label = words + name.textContent.trim();
      if (tag.textContent !== label) tag.textContent = label;
      [document.querySelector('.dock'), document.getElementById('cheer'), document.getElementById('inviteBtn'), document.querySelector('footer')].forEach(e => mark(e, 'more'));
      const role = owner ? 'owner' : 'guest';
      if (navRole === role) return;
      navRole = role; nav.innerHTML = '';
      if (owner) { navButton('انشر', null, click('shareBtn'), true); navButton('الهدايا', 'gifts'); navButton('الديكور', 'decor'); }
      else { navButton('ابعت هدية', null, () => { const g = document.getElementById('openGiftModalBtn'); if (g.style.display === 'none') showToast('هديتك وصلت قبل كده'); else g.click(); }, true); navButton('سلّم من بعيد', null, hello); navButton('الهدايا', 'gifts'); }
      navButton('المزيد', 'more');
    }
    // one tap greeting from afar: only a name is needed
    function hello() {
      openSheet('<h3>سلّم من بعيد</h3><input id="hiName" maxlength="30" placeholder="اسمك" aria-label="اسمك"><button type="button" class="big" id="hiSend">ابعت السلام</button>');
      on('hiSend', async () => {
        const senderName = document.getElementById('hiName').value.trim();
        if (!senderName) return showToast('اكتب اسمك الأول');
        try {
          await api('/api/balconies/' + state.slug + '/gifts', { method: 'POST', body: JSON.stringify({ senderName, message: 'سلام من بعيد، رمضان كريم', lanternShape: 'فانوس صاج ملوّن', lanternGlow: 'ذهبي دافئ', drink: 'قمر الدين', dish: 'كنافة', visitorId: visitorId() }) });
          try { localStorage.setItem('fanousak_sent_' + state.slug, '1'); } catch {}
          sheet.close(); showToast('سلامك وصل'); loadBalcony();
        } catch (e) { showToast(e.message || 'معرفناش نبعت'); }
      });
    }
    function extras(gifts) {
      layout();
      const box = document.getElementById('giftsGrid').parentElement;
      let note = document.getElementById('welcome');
      if (!note) { note = document.createElement('div'); note.id = 'welcome'; note.className = 'dock'; box.prepend(note); }
      const owner = !!(state.balcony && state.balcony.isOwner);
      note.hidden = !owner; if (!owner) return;
      note.innerHTML = '<p id="viewsLine"></p>' + (gifts.length ? '' : '<p>هدية ترحيب من فانوسك: رمضان كريم، ومكانك منور بيك قبل أي حد.</p>') + '<button type="button" class="row" id="remind">ذكّر صحابك</button>';
      document.getElementById('viewsLine').textContent = 'عدّوا على مكانك: ' + (state.balcony.views || 0);
      on('remind', () => window.open('https://wa.me/?text=' + encodeURIComponent('رمضان قرّب، لسه مستني هديتك في مكاني ' + location.origin + '/h/' + state.slug)));
    }
    window.extras = extras;
    const fit = () => { const r = document.documentElement.style; r.setProperty('--top', document.querySelector('header').offsetHeight + 'px'); r.setProperty('--nav', nav.offsetHeight + 'px'); };
    new ResizeObserver(fit).observe(nav); new ResizeObserver(fit).observe(document.querySelector('header'));

    // Visual preview, home page only: /?preview=1 (sample data, nothing is saved)
    function showPreview(open) {
      state.unlockAtMs = open ? Date.now() : Date.now() + 39 * 86400000;
      state.isUnlocked = open;
      state.serverOffsetMs = 0;
      state.balcony = { isOwner: false };
      document.getElementById('landingSection').classList.add('hidden');
      document.getElementById('balconySection').classList.remove('hidden');
      document.getElementById('balconyOwnerTitle').textContent = 'معاينة';
      document.getElementById('cdStatus').textContent = open ? '🎆 ضرب المدفع! رمضان كريم' : '⏳ متبقي على فتح الفوانيس:';
      renderGifts([{ id: 0, mode: 'both', lanternShape: 'فانوس هلال', drink: 'سوبيا', dish: 'قطايف', senderName: 'منى', message: open ? 'رمضان كريم وكل سنة وأنت طيب' : null, locked: !open }]);
      document.getElementById('giftsGrid').style.pointerEvents = 'none';
      updateCountdown();
    }
    if (!state.slug && params.get('preview') === '1') {
      const bar = document.getElementById('previewBar');
      bar.hidden = false;
      let open = false, scene = 'balcony';
      document.getElementById('pvTheme').onclick = flipTheme;
      document.getElementById('pvScene').onclick = () => { scene = scene === 'balcony' ? 'iftar' : 'balcony'; applyScene(scene); };
      document.getElementById('pvLock').onclick = () => { open = !open; showPreview(open); };
      showPreview(false);
    }

    setInterval(updateCountdown, 1000);

    if (state.slug) {
      state.ownerToken = loadOwnerToken(state.slug);
      loadBalcony();
    } else if (params.get('preview') !== '1') {
      document.getElementById('landingSection').classList.remove('hidden');
    }
  </script>
</body>
</html>`;
}
