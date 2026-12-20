
(function () {
  "use strict";

  if (window.__SMMXGEN_HOME_V1__) return;
  window.__SMMXGEN_HOME_V1__ = true;

  /* ======================================
     CONFIG — EDIT YOUR CONTENT HERE
     ====================================== */

  const CONFIG = {

    services: [
      {
        platform: "Instagram",
        icon: "◎",
        title: "Instagram Followers",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: "Popular"
      },
      {
        platform: "Instagram",
        icon: "◎",
        title: "Instagram Likes",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: ""
      },
      {
        platform: "Facebook",
        icon: "f",
        title: "Facebook Followers",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: ""
      },
      {
        platform: "TikTok",
        icon: "♪",
        title: "TikTok Followers",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: "Popular"
      },
      {
        platform: "YouTube",
        icon: "▶",
        title: "YouTube Views",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: ""
      },
      {
        platform: "Telegram",
        icon: "➤",
        title: "Telegram Members",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: ""
      },
      {
        platform: "X",
        icon: "𝕏",
        title: "X Followers",
        description: "Add your service description here.",
        price: "$0.00",
        unit: "per 1K",
        href: "#",
        tag: ""
      }
    ],

    payments: [
      "Visa",
      "Mastercard",
      "Binance",
      "Cryptomus",
      "Heleket",
      "2328.io"
    ],

    reviews: [
      {
        name: "Customer review",
        detail: "Replace with a verified customer review.",
        rating: "★★★★★"
      },
      {
        name: "Customer review",
        detail: "Replace with a verified customer review.",
        rating: "★★★★★"
      },
      {
        name: "Customer review",
        detail: "Replace with a verified customer review.",
        rating: "★★★★★"
      }
    ],

    supportUrl: "/"
  };

  const $ = id => document.getElementById(id);

  const safe = value =>
    String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  /* ======================================
     HERO + ORIGINAL LOGIN
     ====================================== */

  function buildHero() {
    const block = $("block_428");

    if (!block) return;

    document.body.classList.add("sx-home");

    const columns = block.querySelectorAll(".col-lg-7, .col-lg-5");

    if (columns.length) {
      columns[0].innerHTML = `
        <div class="sx-kicker">
          THE NEXT GENERATION OF SOCIAL GROWTH
        </div>

        <h1 class="sx-heading">
          Your Social Growth.<br>
          <span class="sx-gradient-text">
            Reimagined.
          </span>
        </h1>

        <p class="sx-lead">
          Discover a smarter, simpler way to manage
          your social media growth.
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:24px">
          <a class="sx-btn" href="#sx-services">
            Explore Services ↗
          </a>

          <a class="sx-btn sx-btn-secondary" href="#sx-how">
            How it works
          </a>
        </div>

        <div class="sx-platforms">
          <span class="sx-platform-pill">Instagram</span>
          <span class="sx-platform-pill">Facebook</span>
          <span class="sx-platform-pill">TikTok</span>
          <span class="sx-platform-pill">YouTube</span>
          <span class="sx-platform-pill">Telegram</span>
          <span class="sx-platform-pill">X</span>
        </div>
      `;
    }

    /* Preserve original Perfect Panel login form */
    const form = block.querySelector("form");

    if (form) {
      form.setAttribute("aria-label", "SMMXGEN sign in");

      form.querySelectorAll("input").forEach(input => {
        if (input.type !== "hidden" && input.type !== "submit") {
          input.setAttribute(
            "autocomplete",
            input.type === "password"
              ? "current-password"
              : "username"
          );
        }
      });
    }
  }

  /* ======================================
     SERVICES
     ====================================== */

  function serviceCard(service) {
    const href = service.href || "#";

    return `
      <article class="sx-card">

        <div class="sx-service-top">
          <span class="sx-platform-icon">
            ${safe(service.icon)}
          </span>

          <div>
            <h3>${safe(service.title)}</h3>
            <p>${safe(service.platform)}</p>
          </div>
        </div>

        <p>${safe(service.description)}</p>

        <div class="sx-price">
          ${safe(service.price)}
          <small>${safe(service.unit)}</small>
        </div>

        <a class="sx-btn"
           href="${safe(href)}"
           ${href === "#" ? 'data-sx-unconfigured="1"' : ""}>
          Buy Now ↗
        </a>

      </article>
    `;
  }

  function buildServices() {
    const host = $("block_525");

    if (!host) return;

    const platforms = [
      "All",
      ...new Set(CONFIG.services.map(s => s.platform))
    ];

    host.innerHTML = `
      <section class="sx-section" id="sx-services">

        <div class="sx-kicker">QUICK ORDER</div>

        <h2 class="sx-heading">
          Find your
          <span class="sx-gradient-text">next service.</span>
        </h2>

        <p class="sx-lead">
          Browse selected services and go directly
          to the order page.
        </p>

        <div class="sx-tabs">
          ${platforms.map((platform, index) => `
            <button
              class="sx-tab"
              type="button"
              data-sx-filter="${safe(platform)}"
              aria-pressed="${index === 0 ? "true" : "false"}">
              ${safe(platform)}
            </button>
          `).join("")}
        </div>

        <div class="sx-service-list" id="sx-service-list">
          ${CONFIG.services.map(serviceCard).join("")}
        </div>

      </section>
    `;

    host.querySelectorAll("[data-sx-filter]").forEach(button => {
      button.addEventListener("click", () => {

        const platform = button.getAttribute("data-sx-filter");

        host.querySelectorAll("[data-sx-filter]").forEach(item => {
          item.setAttribute("aria-pressed", String(item === button));
        });

        const items = platform === "All"
          ? CONFIG.services
          : CONFIG.services.filter(s => s.platform === platform);

        const list = $("sx-service-list");

        if (list) {
          list.innerHTML = items.map(serviceCard).join("");
        }

      });
    });
  }

  /* ======================================
     FEATURES
     ====================================== */

  function buildFeatures() {

    const host = $("block_526");

    if (!host) return;

    host.innerHTML = `
      <section class="sx-section">

        <div class="sx-kicker">
          ONE PLATFORM · MANY POSSIBILITIES
        </div>

        <h2 class="sx-heading">
          Everything you need.
          <span class="sx-gradient-text">In one place.</span>
        </h2>

        <div class="sx-grid">

          <article class="sx-card">
            <div class="sx-feature-icon">✦</div>
            <h3>Wide Service Selection</h3>
            <p>Explore services across your favorite platforms.</p>
          </article>

          <article class="sx-card">
            <div class="sx-feature-icon">↗</div>
            <h3>Simple Ordering</h3>
            <p>A clear ordering journey designed to save time.</p>
          </article>

          <article class="sx-card">
            <div class="sx-feature-icon">◇</div>
            <h3>Flexible Payments</h3>
            <p>Choose from the payment methods available.</p>
          </article>

        </div>
      </section>
    `;
  }

  /* ======================================
     HOW IT WORKS
     ====================================== */

  function buildHow() {

    const host = $("block_527");

    if (!host) return;

    const steps = [
      ["01", "Choose a service", "Select the platform and service you need."],
      ["02", "Enter your details", "Add the required link and order quantity."],
      ["03", "Place your order", "Complete checkout and follow your order."]
    ];

    host.innerHTML = `
      <section class="sx-section" id="sx-how">

        <div class="sx-kicker">HOW IT WORKS</div>

        <h2 class="sx-heading">
          Three steps.
          <span class="sx-gradient-text">That's it.</span>
        </h2>

        <div class="sx-grid">

          ${steps.map(step => `
            <article class="sx-card">
              <div class="sx-feature-icon">${step[0]}</div>
              <h3>${step[1]}</h3>
              <p>${step[2]}</p>
            </article>
          `).join("")}

        </div>
      </section>
    `;
  }

  /* ======================================
     REVIEWS + PAYMENTS
     ====================================== */

  function buildReviews() {

    const host = $("block_528");

    if (!host) return;

    const reviews = CONFIG.reviews.map(review => `
      <article class="sx-card">

        <div style="color:#9b6a00;letter-spacing:2px">
          ${safe(review.rating)}
        </div>

        <p style="margin:12px 0">
          ${safe(review.detail)}
        </p>

        <h3>${safe(review.name)}</h3>

      </article>
    `).join("");

    const payments = CONFIG.payments.map(payment => `
      <span class="sx-payment">${safe(payment)}</span>
    `).join("");

    host.innerHTML = `
      <section class="sx-section">

        <div class="sx-kicker">CUSTOMER FEEDBACK</div>

        <h2 class="sx-heading">
          Experiences that
          <span class="sx-gradient-text">matter.</span>
        </h2>

        <div class="sx-grid">
          ${reviews}
        </div>

        <div style="margin-top:42px">

          <div class="sx-kicker">PAYMENT OPTIONS</div>

          <h2 class="sx-heading" style="font-size:32px">
            Convenient ways to pay.
          </h2>

          <div class="sx-payments">
            ${payments}
          </div>

        </div>

      </section>
    `;
  }

  /* ======================================
     COMPARISON + FAQ
     ====================================== */

  function buildFAQ() {

    const host = $("block_529");

    if (!host) return;

    const questions = [
      [
        "Can I order without creating an account?",
        "Yes, if guest checkout is enabled for the selected service."
      ],
      [
        "How do I choose the right service?",
        "Review the service description and requirements before ordering."
      ],
      [
        "Which payment methods can I use?",
        "Available payment methods are shown during checkout."
      ],
      [
        "How can I get help with an order?",
        "Contact the support team using the support channel on the website."
      ],
      [
        "Where can I find refill details?",
        "Check the individual service description before ordering."
      ]
    ];

    host.innerHTML = `
      <section class="sx-section">

        <div class="sx-kicker">WHY SMMXGEN</div>

        <h2 class="sx-heading">
          A better way to
          <span class="sx-gradient-text">get things done.</span>
        </h2>

        <div class="sx-table-wrap">
          <table class="sx-table">

            <thead>
              <tr>
                <th>Experience</th>
                <th>SMMXGEN</th>
                <th>Other platforms</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Guest ordering</td>
                <td class="sx-check">Available*</td>
                <td>Varies</td>
              </tr>

              <tr>
                <td>Multiple platforms</td>
                <td class="sx-check">Available*</td>
                <td>Varies</td>
              </tr>

              <tr>
                <td>Payment choices</td>
                <td class="sx-check">Available*</td>
                <td>Varies</td>
              </tr>
            </tbody>

          </table>
        </div>

        <p class="sx-lead" style="font-size:12px;margin-top:12px">
          *Confirm these features match your actual setup.
        </p>

      </section>

      <section class="sx-section sx-faq" id="sx-faq">

        <div class="sx-kicker">FAQ</div>

        <h2 class="sx-heading">
          Questions?
          <span class="sx-gradient-text">Answered.</span>
        </h2>

        ${questions.map(question => `
          <details>
            <summary>${question[0]}</summary>
            <p>${question[1]}</p>
          </details>
        `).join("")}

      </section>
    `;
  }

  /* ======================================
     CTA + FOOTER
     ====================================== */

  function buildFooter() {

    const host = $("block_530");

    if (host) {
      host.innerHTML = `
        <section class="sx-section sx-cta">

          <div class="sx-kicker">
            READY WHEN YOU ARE
          </div>

          <h2 class="sx-heading">
            Make your next move.
          </h2>

          <p class="sx-lead">
            Explore available services and find the option that works for you.
          </p>

          <a class="sx-btn" href="#sx-services">
            Browse Services ↗
          </a>

        </section>
      `;
    }

    const oldFooter = $("block_422");

    if (oldFooter) {
      oldFooter.style.display = "none";
    }

    if (document.querySelector(".sx-footer")) return;

    const footer = document.createElement("footer");

    footer.className = "sx-footer";

    footer.innerHTML = `
      <div class="sx-footer-inner">

        <div>
          <h3>SMMXGEN.</h3>
          <p>
            A simpler way to explore social media services
            and manage your orders.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <nav class="sx-footer-links">
            <a href="#sx-services">Services</a>
            <a href="#sx-how">How it works</a>
            <a href="#sx-faq">FAQ</a>
          </nav>
        </div>

        <div>
          <h3>Account</h3>
          <nav class="sx-footer-links">
            <a href="/login">Sign in</a>
            <a href="/signup">Create account</a>
            <a href="${safe(CONFIG.supportUrl)}">Support</a>
          </nav>
        </div>

      </div>

      <div class="sx-footer-bottom">
        © ${new Date().getFullYear()} SMMXGEN. All rights reserved.
      </div>
    `;

    if (host) {
      host.insertAdjacentElement("afterend", footer);
    }
  }

  /* ======================================
     INITIALIZE
     ====================================== */

  function init() {

    const path = location.pathname.replace(/\/+$/, "") || "/";

    if (path !== "/") return;

    document.body.classList.add("sx-home");

    buildHero();
    buildServices();
    buildFeatures();
    buildHow();
    buildReviews();
    buildFAQ();
    buildFooter();

    document.addEventListener("click", function(event) {

      const link = event.target.closest('[data-sx-unconfigured="1"]');

      if (link) {
        event.preventDefault();

        alert(
          "This service link has not been configured yet. Add the correct URL in CONFIG."
        );
      }

    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
