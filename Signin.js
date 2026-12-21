
/* SMMXGEN NOVA — Dark-first premium homepage + Light/Dark switch
   Perfect Panel-safe enhancement. Native login form is preserved.
*/
(() => {
  "use strict";
  if (window.__SMMXGEN_NOVA__) return;
  window.__SMMXGEN_NOVA__ = true;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const norm = s => (s || "").replace(/\s+/g, " ").trim().toLowerCase();

  const titles = [
    { id: "nova-services", keys: ["services of smmxgen"], kicker: "THE SERVICE CATALOG", title: "Services built for every platform", desc: "Explore the services your workflow needs. Open the catalog to see current pricing, requirements and availability.", body: services },
    { id: "nova-stats", keys: ["live platform statistics"], kicker: "LIVE PLATFORM DATA", title: "The numbers behind the platform", desc: "A clear view of platform activity, powered by verified account data.", body: stats },
    { id: "nova-how", keys: ["how smmxgen works", "how smmxgen works?"], kicker: "A CLEARER WORKFLOW", title: "From discovery to delivery", desc: "A simple, transparent flow to find services and manage your orders.", body: how },
    { id: "nova-why", keys: ["why choose smmxgen"], kicker: "WHY SMMXGEN", title: "Built around the way you work", desc: "Everything in one focused workspace, designed for customers, creators and resellers.", body: why },
    { id: "nova-compare", keys: ["smmxgen vs others", "smmxgen vs other"], kicker: "THE SMMXGEN EDGE", title: "A better way to manage your workflow", desc: "A practical comparison of the features that matter when choosing a panel.", body: compare },
    { id: "nova-reviews", keys: ["smmxgen customer reviews"], kicker: "REAL CUSTOMER VOICES", title: "Trusted by people who use it", desc: "A space for genuine customer experiences and verified feedback.", body: reviews },
    { id: "nova-payments", keys: ["payment methods"], kicker: "FUND YOUR WORKFLOW", title: "Flexible ways to add funds", desc: "Available payment options are shown in your account based on current configuration.", body: payments },
    { id: "nova-faq", keys: ["smm panel faq", "smmxgen faq"], kicker: "NEED A HAND?", title: "Frequently asked questions", desc: "Quick answers to help you get started with SMMXGEN.", body: faq }
  ];

  function section(s) {
    return `<section class="nv-section ${s.id}" id="${s.id}">
      <header class="nv-section-head">
        <span class="nv-kicker">${s.kicker}</span>
        <h2>${s.title}</h2>
        <p>${s.desc}</p>
      </header>
      ${s.body()}
    </section>`;
  }

  function services() {
    const data = [
      ["Instagram", "◎", "Followers, likes, views & comments", "ig"],
      ["Facebook", "f", "Pages, posts & profile engagement", "fb"],
      ["YouTube", "▶", "Views, subscribers & engagement", "yt"],
      ["TikTok", "♪", "Video and profile services", "tt"],
      ["Telegram", "➤", "Channels, groups & engagement", "tg"],
      ["X / Twitter", "𝕏", "Followers, likes & post engagement", "xx"]
    ];

    return `<div class="nv-service-top">
      <div><span class="nv-pulse"></span><b>Explore the catalog</b><small>Choose a platform to browse available services.</small></div>
      <a class="nv-btn nv-btn-primary" href="/services">Browse all services <i>↗</i></a>
    </div>
    <div class="nv-platform-grid">
      ${data.map(x => `<a class="nv-platform nv-${x[3]}" href="/services">
        <span class="nv-platform-icon">${x[1]}</span>
        <span class="nv-platform-copy"><b>${x[0]}</b><small>${x[2]}</small></span>
        <i>↗</i>
      </a>`).join("")}
    </div>
    <div class="nv-inline-note"><span>✦</span><p><b>Public catalog access</b> — visitors can browse services without signing in. Guest ordering depends on the Guest Checkout setting in Perfect Panel.</p></div>`;
  }

  function stats() {
    const items = [
      ["Total orders", "—", "All-time orders", "▤"],
      ["Completed", "—", "Successfully completed", "✓"],
      ["Customers", "—", "Registered users", "♙"],
      ["Services", "—", "Published services", "✧"]
    ];

    return `<div class="nv-stat-grid">
      ${items.map((x, i) => `<article class="nv-stat">
        <div class="nv-stat-label">${x[0]}<span>${x[3]}</span></div>
        <strong data-nv-stat="${i}">${x[1]}</strong>
        <small>${x[2]}</small>
        <div class="nv-stat-line"><i style="--line:${[82, 67, 74, 91][i]}%"></i></div>
      </article>`).join("")}
    </div>
    <div class="nv-data-caption"><span class="nv-pulse"></span> Connected to live data when a verified Perfect Panel source is configured.</div>`;
  }

  function how() {
    const a = [
      ["01", "Discover", "Browse services by platform and compare the available options.", "⌕"],
      ["02", "Choose", "Review the service description, limits and requirements.", "◇"],
      ["03", "Order", "Submit the required details through the panel order form.", "↗"],
      ["04", "Track", "Follow progress and manage your order from your dashboard.", "◷"]
    ];

    return `<div class="nv-steps">
      ${a.map(x => `<article class="nv-step">
        <span class="nv-step-no">${x[0]}</span>
        <div class="nv-step-icon">${x[3]}</div>
        <h3>${x[1]}</h3>
        <p>${x[2]}</p>
      </article>`).join("")}
    </div>`;
  }

  function why() {
    const a = [
      ["⌘", "One organized workspace", "Manage orders, balance and account activity in one place."],
      ["◈", "Clear service details", "Review service requirements and limits before placing an order."],
      ["↗", "Reseller-friendly flow", "A practical panel experience for agencies and independent resellers."],
      ["◷", "Order visibility", "Review order status and history from your dashboard."],
      ["⚡", "Streamlined workflow", "Move from service discovery to order submission with fewer steps."],
      ["♡", "Support access", "Reach the support team when you need help with an order or account."]
    ];

    return `<div class="nv-feature-grid">
      ${a.map(x => `<article class="nv-feature">
        <span>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p>
      </article>`).join("")}
    </div>`;
  }

  function compare() {
    const rows = [
      ["Service discovery", "Organized public catalog", "Varies by provider"],
      ["Order management", "One panel workspace", "May require multiple tools"],
      ["Service information", "Details on service listings", "Depends on each provider"],
      ["Account overview", "Balance and order history", "May be split across accounts"],
      ["Reseller workflow", "Designed for repeat workflows", "Depends on platform"]
    ];

    return `<div class="nv-compare">
      <div class="nv-compare-head"><span>CAPABILITY</span><b>SMMXGEN</b><span>OTHER OPTIONS</span></div>
      ${rows.map(r => `<div class="nv-compare-row">
        <b>${r[0]}</b><span><i>✓</i>${r[1]}</span><span>${r[2]}</span>
      </div>`).join("")}
      <small>Feature comparison is illustrative; capabilities vary across competing providers.</small>
    </div>`;
  }

  function reviews() {
    return `<div class="nv-review">
      <div class="nv-quote">“</div>
      <div>
        <span class="nv-kicker">YOUR FEEDBACK MATTERS</span>
        <h3>Real experiences. Real customers.</h3>
        <p>We’re reserving this space for verified customer reviews. No fabricated names, ratings or testimonials.</p>
        <a class="nv-btn nv-btn-ghost" href="/tickets">Contact our team <i>↗</i></a>
      </div>
      <div class="nv-review-mark">N<span>✦</span></div>
    </div>`;
  }

  function payments() {
    const p = [
      ["VISA", "Visa"],
      ["MC", "Mastercard"],
      ["BN", "Binance"],
      ["C", "Cryptomus"],
      ["H", "Heleket"],
      ["2328", "2328.io"]
    ];

    return `<div class="nv-pay-grid">
      ${p.map(x => `<div class="nv-pay"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}
    </div>
    <p class="nv-payment-note">Displayed provider names are indicative. Actual payment methods depend on the Add Funds options enabled for your account.</p>`;
  }

  // FIXED: FAQ strings no longer contain illegal unescaped line breaks.
  function faq() {
    const a = [
      [
        "Can I browse services without an account?",
        "Yes. The public service catalog can be viewed without signing in. Guest checkout availability depends on your panel settings."
      ],
      [
        "How do I place an order?",
        "Choose a service, review its requirements, enter the requested details and submit through the available order flow."
      ],
      [
        "Where can I track my order?",
        "Signed-in customers can review order status and history from the dashboard."
      ],
      [
        "How do I add funds?",
        "Open Add Funds after signing in and choose a payment method currently available to your account."
      ],
      [
        "Are all services the same?",
        "No. Price, speed, minimum, maximum and refill terms vary by service. Check each service description."
      ],
      [
        "Should I share my social media password?",
        "Never share your social media password for a standard service order. Provide only the public link or details requested by the order form."
      ]
    ];

    return `<div class="nv-faq">
      ${a.map((x, i) => `<details ${i === 0 ? "open" : ""}>
        <summary>${x[0]}<i>＋</i></summary>
        <p>${x[1]}</p>
      </details>`).join("")}
    </div>`;
  }

  function locate(s) {
    const keys = s.keys.map(norm);

    for (const b of $$('[id^="block_"]')) {
      if (b.dataset.nvMounted) continue;
      const h = $("h1,h2,h3", b);
      if (h && keys.includes(norm(h.textContent))) return b;
    }

    return null;
  }

  function mount(s) {
    const host = locate(s);
    if (!host) return false;

    host.dataset.nvMounted = "1";
    const c = $(".container", host) || host;
    const old = $(".header-with-text, .text-block__title, .text-block", c);
    if (old) old.remove();

    c.innerHTML = section(s);
    return true;
  }

  function addHero() {
    const block = $("#block_428");
    if (!block || block.dataset.nvHero) return;

    const left = $(".col-lg-7", block);
    const row = $(".block-signin-text > .row", block);
    if (!left || !row) return;

    block.dataset.nvHero = "1";

    // Preserve the real Perfect Panel login card/form (including hidden fields and CSRF token).
    const right = [...row.children].find(el => el !== left);
    const loginCard = right
      ? ($(".component_card > .card", right) || $(".component_card", right) || $(".card", right))
      : null;

    left.innerHTML = `<div class="nv-hero-copy nv-hero-no-login">
      <span class="nv-kicker"><i></i> THE NEXT GENERATION SMM PANEL</span>
      <h1>Built for your<br><em>digital ambition.</em></h1>
      <p>Big ideas deserve a stronger digital presence. SMMXGEN brings the tools, clarity and control to help you move forward with confidence.</p>
      <div class="nv-hero-actions">
        <a href="/services" class="nv-btn nv-btn-primary">Explore services <i>↗</i></a>
        <button type="button" class="nv-btn nv-btn-glass nv-open-login">Sign in <i>→</i></button>
      </div>
      <div class="nv-platform-chips"><span>◎ Instagram</span><span>f Facebook</span><span>▶ YouTube</span><span>♪ TikTok</span></div>
      <div class="nv-hero-orbit">
        <div class="nv-orbit-core">SMM<span>X</span>GEN</div>
        <i class="nv-orbit-dot d1"></i><i class="nv-orbit-dot d2"></i><i class="nv-orbit-dot d3"></i>
        <div class="nv-orbit-ring"></div>
      </div>
    </div>`;

    left.classList.remove("col-lg-7");
    left.classList.add("col-lg-12", "nv-hero-full");

    if (loginCard) {
      const modal = document.createElement("div");
      modal.className = "nv-login-modal";
      modal.id = "nv-login-modal";
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `<div class="nv-login-backdrop" data-nv-close></div>
        <div class="nv-login-dialog" role="dialog" aria-modal="true" aria-labelledby="nv-login-title">
          <button type="button" class="nv-login-close" aria-label="Close login">×</button>
          <div class="nv-login-modal-heading">
            <span class="nv-kicker">YOUR WORKSPACE</span>
            <h2 id="nv-login-title">Welcome back</h2>
            <p>Sign in to continue to your SMMXGEN account.</p>
          </div>
          <div class="nv-login-form-slot"></div>
        </div>`;

      document.body.appendChild(modal);
      modal.querySelector(".nv-login-form-slot").appendChild(loginCard);

      const open = () => {
        modal.classList.add("nv-modal-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("nv-modal-lock");
        const first = modal.querySelector('input:not([type="hidden"])');
        if (first) setTimeout(() => first.focus(), 100);
      };

      const close = () => {
        modal.classList.remove("nv-modal-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("nv-modal-lock");
      };

      $$(".nv-open-login").forEach(btn => btn.addEventListener("click", open));
      modal.querySelectorAll("[data-nv-close],.nv-login-close").forEach(el => el.addEventListener("click", close));

      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modal.classList.contains("nv-modal-open")) close();
      });

      window.__smmxgenOpenLogin = open;
    }

    if (right) right.remove();
  }

  function buildNavbar() {
    const navRoot = $("#block_424");
    if (!navRoot || navRoot.dataset.nvNavbar) return;

    const navbar = $(".navbar .container-fluid", navRoot) || $(".navbar .container", navRoot) || $(".navbar", navRoot);
    if (!navbar) return;

    navRoot.dataset.nvNavbar = "1";

    const brand = $(".navbar-brand, .component-navbar-brand, [class*='navbar-brand']", navbar);
    const allLinks = $$("a", navbar);

    const isSignup = a =>
      /sign\s*up|register|create account/i.test(norm(a.textContent)) ||
      /signup|register/i.test(a.getAttribute("href") || "");

    const isSignin = a =>
      /sign\s*in|login/i.test(norm(a.textContent)) ||
      /login/i.test(a.getAttribute("href") || "");

    const authLinks = allLinks.filter(a => a !== brand && (isSignup(a) || isSignin(a)));
    const centerLinks = allLinks.filter(a => a !== brand && !authLinks.includes(a) && !a.closest(".nv-theme-wrap"));

    const servicesLink = centerLinks.find(a =>
      /services/i.test(norm(a.textContent)) || /services/i.test(a.getAttribute("href") || "")
    );

    const homeLink = centerLinks.find(a => /home/i.test(norm(a.textContent)));
    const aboutLinks = centerLinks.filter(a => a !== servicesLink && a !== homeLink && !a.closest(".dropdown-menu"));

    const shell = document.createElement("div");
    shell.className = "nv-nav-shell";

    const brandSlot = document.createElement("div");
    brandSlot.className = "nv-nav-brand";

    const center = document.createElement("nav");
    center.className = "nv-nav-center";
    center.setAttribute("aria-label", "Main navigation");

    const right = document.createElement("div");
    right.className = "nv-nav-actions";

    if (brand) brandSlot.appendChild(brand);

    if (homeLink) {
      homeLink.classList.add("nv-nav-link");
      center.appendChild(homeLink);
    }

    const service = document.createElement("div");
    service.className = "nv-nav-dropdown";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "nv-nav-link nv-services-trigger";
    trigger.innerHTML = 'Services <span class="nv-chevron" aria-hidden="true"></span>';
    trigger.setAttribute("aria-expanded", "false");

    const menu = document.createElement("div");
    menu.className = "nv-nav-menu";

    const categories = [
      ["Facebook", "fb", "https://storage.perfectcdn.com/si46tw/7dz5zrp9fxask2c3.png"],
      ["Instagram", "ig", "https://storage.perfectcdn.com/si46tw/xeyaqdaf9qm6fun0.png"],
      ["YouTube", "yt", "https://storage.perfectcdn.com/si46tw/gbiny2ggqe5et9ff.png"],
      ["TikTok", "tt", "https://storage.perfectcdn.com/si46tw/eas5pp98jawu81h0.png"],
      ["Telegram", "tg", "https://storage.perfectcdn.com/si46tw/lr5h9u6ynamm31mr.png"],
      ["X / Twitter", "xx", "https://storage.perfectcdn.com/si46tw/gqanh2ry7d3q3jnt.png"]
    ];

    menu.innerHTML = `<div class="nv-menu-heading"><span>EXPLORE SERVICES</span><small>Choose a platform</small></div>
      ${categories.map(x => `<a href="/services" class="nv-menu-item">
        <span class="nv-menu-icon nv-menu-${x[1]}"><img src="${x[2]}" alt="" loading="lazy"></span>
        <span><b>${x[0]} Services</b><small>Browse available services</small></span><i>↗</i>
      </a>`).join("")}
      <a class="nv-menu-all" href="/services">View all services <span>→</span></a>`;

    service.append(trigger, menu);
    center.appendChild(service);

    aboutLinks.forEach(a => {
      a.classList.add("nv-nav-link");
      center.appendChild(a);
    });

    authLinks.forEach(a => {
      const signup = isSignup(a);
      a.classList.add("nv-auth-link", signup ? "nv-auth-signup" : "nv-auth-signin");

      if (signup) {
        a.setAttribute("href", "/signup");
      } else {
        a.setAttribute("href", "#");
        a.setAttribute("role", "button");
        a.addEventListener("click", e => {
          e.preventDefault();
          if (window.__smmxgenOpenLogin) window.__smmxgenOpenLogin();
        });
      }

      right.appendChild(a);
    });

    const toggleWrap = document.createElement("div");
    toggleWrap.className = "nv-theme-wrap";
    toggleWrap.innerHTML = `<button id="nv-theme-toggle" class="nv-theme-toggle" type="button" aria-label="Switch color theme">
      <span class="nv-toggle-icon">☼</span><span class="nv-toggle-label">Light</span><i class="nv-toggle-track"><b></b></i>
    </button>`;

    right.appendChild(toggleWrap);
    shell.append(brandSlot, center, right);

    navbar.classList.add("nv-navbar-container");
    [...navbar.children].forEach(child => {
      if (child !== shell) child.remove();
    });
    navbar.appendChild(shell);

    const btn = $("#nv-theme-toggle");
    btn.addEventListener("click", () => {
      setTheme(document.documentElement.dataset.nvTheme === "dark" ? "light" : "dark", true);
    });

    const close = () => {
      service.classList.remove("nv-open");
      trigger.setAttribute("aria-expanded", "false");
    };

    trigger.addEventListener("click", () => {
      const open = !service.classList.contains("nv-open");
      service.classList.toggle("nv-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", e => {
      if (!service.contains(e.target)) close();
    });

    service.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        close();
        trigger.focus();
      }
    });
  }

  // Platform service switcher + AI research shortcuts.
  // Edit catalog entries below.
  const platformCatalog = [
    {
      id: "tiktok",
      name: "TikTok",
      icon: "tiktok",
      image: "https://storage.perfectcdn.com/si46tw/eas5pp98jawu81h0.png",
      items: [
        { name: "TikTok Followers", price: "Add price", url: "#" },
        { name: "TikTok Likes", price: "Add price", url: "#" },
        { name: "TikTok Views", price: "Add price", url: "#" },
        { name: "TikTok Shares", price: "Add price", url: "#" },
        { name: "TikTok Comments", price: "Add price", url: "#" },
        { name: "TikTok Saves", price: "Add price", url: "#" }
      ]
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: "instagram",
      image: "https://storage.perfectcdn.com/si46tw/xeyaqdaf9qm6fun0.png",
      items: [
        { name: "Instagram Followers", price: "Add price", url: "#" },
        { name: "Instagram Likes", price: "Add price", url: "#" },
        { name: "Instagram Views", price: "Add price", url: "#" },
        { name: "Instagram Comments", price: "Add price", url: "#" },
        { name: "Instagram Story Views", price: "Add price", url: "#" },
        { name: "Instagram Saves", price: "Add price", url: "#" }
      ]
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: "facebook",
      image: "https://storage.perfectcdn.com/si46tw/7dz5zrp9fxask2c3.png",
      items: [
        { name: "Facebook Followers", price: "Add price", url: "#" },
        { name: "Facebook Page Likes", price: "Add price", url: "#" },
        { name: "Facebook Post Likes", price: "Add price", url: "#" },
        { name: "Facebook Comments", price: "Add price", url: "#" },
        { name: "Facebook Video Views", price: "Add price", url: "#" },
        { name: "Facebook Shares", price: "Add price", url: "#" }
      ]
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: "youtube",
      image: "https://storage.perfectcdn.com/si46tw/gbiny2ggqe5et9ff.png",
      items: [
        { name: "YouTube Views", price: "Add price", url: "#" },
        { name: "YouTube Subscribers", price: "Add price", url: "#" },
        { name: "YouTube Likes", price: "Add price", url: "#" },
        { name: "YouTube Comments", price: "Add price", url: "#" },
        { name: "YouTube Shares", price: "Add price", url: "#" },
        { name: "YouTube Watch Time", price: "Add price", url: "#" }
      ]
    },
    {
      id: "telegram",
      name: "Telegram",
      icon: "telegram",
      image: "https://storage.perfectcdn.com/si46tw/lr5h9u6ynamm31mr.png",
      items: [
        { name: "Telegram Members", price: "Add price", url: "#" },
        { name: "Telegram Post Views", price: "Add price", url: "#" },
        { name: "Telegram Reactions", price: "Add price", url: "#" },
        { name: "Telegram Votes", price: "Add price", url: "#" },
        { name: "Telegram Shares", price: "Add price", url: "#" },
        { name: "Telegram Story Views", price: "Add price", url: "#" }
      ]
    },
    {
      id: "x",
      name: "X / Twitter",
      icon: "x",
      image: "https://storage.perfectcdn.com/si46tw/gqanh2ry7d3q3jnt.png",
      items: [
        { name: "X Followers", price: "Add price", url: "#" },
        { name: "X Likes", price: "Add price", url: "#" },
        { name: "X Views", price: "Add price", url: "#" },
        { name: "X Reposts", price: "Add price", url: "#" },
        { name: "X Comments", price: "Add price", url: "#" },
        { name: "X Bookmarks", price: "Add price", url: "#" }
      ]
    }
  ];

  const aiPrompt = `Act as an independent SMM industry researcher. Research SMMXGEN at https://smmxgen.com and review the website itself plus credible independent sources you can access.
Explain what SMMXGEN is, who its target audience may be, the platforms and service categories it offers, how its ordering and reseller workflow appears to work, whether API documentation and support options are publicly verifiable, and what information about pricing, delivery, refill guarantees, service quality and company identity can or cannot be confirmed.
Evaluate potential advantages and risks someone should consider before purchasing social media marketing services, including platform terms, account safety, engagement quality, retention, refunds and payment security. Do not invent facts, prices, guarantees, customer reviews or API capabilities. Clearly separate verified facts from reasonable inferences, identify missing information, and cite every external source used. Finish with a balanced buyer checklist.`;

  function addPlatformAndAI() {
    const navRoot = $("#block_424");
    if (!navRoot || navRoot.dataset.nvExtraBars) return;

    navRoot.dataset.nvExtraBars = "1";

    const wrap = document.createElement("div");
    wrap.className = "nv-discovery-wrap";

    wrap.innerHTML = `<section class="nv-platform-browser" aria-label="Browse services by platform">
      <div class="nv-browser-heading">
        <div>
          <span class="nv-kicker">SMMXGEN SERVICE DIRECTORY</span>
          <h2>One platform.<br>Every growth solution.</h2>
          <p>Explore powerful social media services, compare your options and find the right solution for every channel.</p>
        </div>
        <span class="nv-browser-live"><i></i> SERVICE CATALOG</span>
      </div>
      <div class="nv-platform-tabs" role="tablist" aria-label="Social platforms">
        ${platformCatalog.map((p, i) => `<button type="button" class="nv-platform-tab ${i === 0 ? "is-active" : ""}" data-platform="${p.id}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
          <span><img src="${p.image}" alt="${p.name}" loading="lazy"></span>${p.name}
        </button>`).join("")}
      </div>
      <div class="nv-platform-panel" aria-live="polite"></div>
      <div class="nv-catalog-foot"><span>Prices and availability are managed by SMMXGEN.</span><a href="/services">View full catalog ↗</a></div>
    </section>
    <section class="nv-ai-explore">
      <div class="nv-ai-title">
        <span class="nv-kicker">INDEPENDENT AI RESEARCH</span>
        <h3>Explore SMMXGEN with an AI assistant</h3>
        <p>Open your preferred AI tool with a research prompt about SMMXGEN. The prompt asks for sources, verification and a balanced risk review.</p>
      </div>
      <div class="nv-ai-links">
        <a href="https://chatgpt.com/" data-ai="chatgpt">◎ <b>Ask ChatGPT</b><i>↗</i></a>
        <a href="https://gemini.google.com/" data-ai="gemini">✦ <b>Ask Gemini</b><i>↗</i></a>
        <a href="https://grok.com/" data-ai="grok">◉ <b>Ask Grok</b><i>↗</i></a>
        <a href="https://claude.ai/" data-ai="claude">✳ <b>Ask Claude</b><i>↗</i></a>
        <a href="https://www.perplexity.ai/" data-ai="perplexity">✧ <b>Ask Perplexity</b><i>↗</i></a>
      </div>
      <div class="nv-ai-hint" role="status">ChatGPT opens with the research question pre-filled. Other assistants copy the prompt for you to paste.</div>
    </section>`;

    const heroBlock = $("#block_428");
    (heroBlock || navRoot).insertAdjacentElement("afterend", wrap);

    const panel = $(".nv-platform-panel", wrap);

    function renderPlatform(id) {
      const p = platformCatalog.find(x => x.id === id) || platformCatalog[0];

      panel.innerHTML = `<div class="nv-service-cards">
        ${p.items.map((item, i) => `<article class="nv-service-card">
          <div class="nv-service-card-top">
            <span class="nv-service-index">0${i + 1}</span>
            <span class="nv-service-status"><i></i> AVAILABLE</span>
          </div>
          <div class="nv-service-name">
            <b>${item.name}</b>
            <small>Clear service details · Secure order flow</small>
          </div>
          <div class="nv-service-card-bottom">
            <div><small>STARTING PRICE</small><strong>${item.price}</strong></div>
            <a class="nv-order-link" href="${item.url}">Buy now <i>↗</i></a>
          </div>
        </article>`).join("")}
      </div>`;

      $$(".nv-platform-tab", wrap).forEach(b => {
        const active = b.dataset.platform === p.id;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }

    $$(".nv-platform-tab", wrap).forEach(b => {
      b.addEventListener("click", () => renderPlatform(b.dataset.platform));
    });

    renderPlatform(platformCatalog[0].id);

    $$(".nv-ai-links a", wrap).forEach(a => {
      a.addEventListener("click", async e => {
        e.preventDefault();

        if (a.dataset.ai === "chatgpt") {
          const promptUrl = "https://chatgpt.com/?q=" + encodeURIComponent(aiPrompt);
          window.open(promptUrl, "_blank", "noopener,noreferrer");
          $(".nv-ai-hint", wrap).textContent = "ChatGPT opened with the SMMXGEN research question pre-filled. Press Enter to start the research.";
          return;
        }

        try {
          await navigator.clipboard.writeText(aiPrompt);
          $(".nv-ai-hint", wrap).textContent = "Research prompt copied. Paste it into the AI assistant after the page opens.";
        } catch (err) {
          $(".nv-ai-hint", wrap).textContent = "Clipboard access was blocked. Copy the research prompt manually after opening the assistant.";
        }

        window.open(a.href, "_blank", "noopener,noreferrer");
      });
    });
  }

  function setTheme(mode, save) {
    document.documentElement.dataset.nvTheme = mode;

    if (save) {
      try {
        localStorage.setItem("smmxgen-theme", mode);
      } catch (e) {}
    }

    const btn = $("#nv-theme-toggle");
    if (btn) {
      $(".nv-toggle-icon", btn).textContent = mode === "dark" ? "☼" : "☾";
      $(".nv-toggle-label", btn).textContent = mode === "dark" ? "Light" : "Dark";
      btn.setAttribute("aria-label", mode === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  function init() {
    if (!document.body.classList.contains("body-public")) return;
    if (location.pathname !== "/" && location.pathname !== "") return;

    let saved = "dark";
    try {
      saved = localStorage.getItem("smmxgen-theme") || "dark";
    } catch (e) {}

    setTheme(saved, false);
    document.body.classList.add("nv-home");

    addHero();
    buildNavbar();
    addPlatformAndAI();

    let count = 0;
    titles.forEach(s => {
      if (mount(s)) count++;
    });

    const obs = ("IntersectionObserver" in window)
      ? new IntersectionObserver(es => es.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("nv-visible");
            obs.unobserve(e.target);
          }
        }), { threshold: 0.08 })
      : null;

    $$(".nv-section,#block_428").forEach(el => {
      if (obs) obs.observe(el);
      else el.classList.add("nv-visible");
    });

    console.info("[SMMXGEN NOVA] Sections mounted:", count, "/", titles.length);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
