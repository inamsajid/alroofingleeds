/**
 * A & L Roofing Leeds Ltd — Interactive Behaviour
 * Header state, scroll reveals, donut gauges, tabbed specs, gallery lightbox,
 * searchable service areas, and validated quotation form.
 */

const AREAS_COVERED = [
  "Woodhouse", "Burley", "Kirkstall", "Hawksworth", "Becketts Park", "Headingley",
  "Hyde Park", "Meanwood", "Chapel Allerton", "Chapeltown", "Little London", "Potternewton",
  "Scott Hall", "Sheepscar", "Fearnville", "Gipton", "Gledhow", "Harehills",
  "Oakwood", "Roundhay", "Burmantofts", "Cross Green", "East End Park", "Osmondthorpe",
  "Richmond Hill", "Belle Isle", "Hunslet", "Middleton", "Stourton", "Beeston",
  "Cottingley", "Holbeck", "Armley", "Farnley", "New Farnley", "Wortley",
  "Bramley", "Rodley", "Swinnow", "Killingbeck", "Seacroft", "Scarcroft",
  "Swarcliffe", "Thorner", "Whinmoor", "Austhorpe", "Barwick in Elmet", "Colton",
  "Cross Gates", "Halton", "Halton Moor", "Scholes", "Whitkirk", "Adel",
  "Bramhope", "Cookridge", "Eccup", "Holt Park", "Ireland Wood", "Lawnswood",
  "Moor Grange", "Tinshill", "Weetwood", "West Park", "Bardsey", "East Keswick",
  "Harewood", "Moor Allerton", "Shadwell", "Weardley", "Wike", "Horsforth",
  "Rawdon", "Yeadon", "Guiseley", "Otley", "Pool", "Collingham",
  "Linton", "Wetherby", "Boston Spa", "Bramham", "Clifford", "Thorp Arch",
  "Walton", "Saxton", "Stutton", "Ulleskelf", "Church Fenton", "Tadcaster",
  "Selby", "Aberford", "Ferry Fryston", "Garforth", "Hillam", "Kippax",
  "Ledsham", "Micklefield", "Monk Fryston", "Sherburn in Elmet", "South Milford", "Great Preston",
  "Methley", "Oulton", "Rothwell", "Swillington", "Woodlesford", "Churwell",
  "Gildersome", "Morley", "Calverley", "Farsley", "Pudsey", "Stanningley",
  "Addingham", "Ben Rhydding", "Burley in Wharfedale", "Ilkley", "Menston", "Bradford",
  "Allerton Bywater"
];

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndNav();
  initScrollRevealsAndGauges();
  initTabbedSpecs();
  initCompanyVideo();
  initGalleryAndLightbox();
  initAreasFilter();
  initQuotationForm();
});

function initHeaderAndNav() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  // Highlight active menu anchor matching viewport section
  const trackedIds = [
    "home",
    "products-images",
    "about-us",
    "emergency-callout",
    "contacts",
    "location",
    "recently-completed"
  ];
  const sections = trackedIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

function initScrollRevealsAndGauges() {
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  const donutFills = Array.from(document.querySelectorAll(".donut-fill"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animateDonut = (circle) => {
    const pct = Number(circle.dataset.percent || 80);
    const circumference = 2 * Math.PI * 52; // ~326.72
    circle.style.strokeDashoffset = String(circumference * (1 - pct / 100));
  };

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    donutFills.forEach(animateDonut);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".donut-fill").forEach(animateDonut);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}

function initTabbedSpecs() {
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  const jumpLinks = Array.from(document.querySelectorAll("[data-select-tab]"));

  const activateTab = (tabKey) => {
    tabBtns.forEach((btn) => {
      const selected = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });
    tabPanels.forEach((panel) => {
      const match = panel.id === `panel-${tabKey}`;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  jumpLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.dataset.selectTab) {
        activateTab(link.dataset.selectTab);
      }
    });
  });
}

function initCompanyVideo() {
  const video = document.getElementById("company-video");
  const playBtn = document.getElementById("video-play-btn");
  if (!video || !playBtn) return;

  playBtn.addEventListener("click", () => {
    playBtn.classList.add("is-hidden");
    video.play().catch(() => {
      playBtn.classList.remove("is-hidden");
    });
  });

  video.addEventListener("play", () => playBtn.classList.add("is-hidden"));
  video.addEventListener("ended", () => playBtn.classList.remove("is-hidden"));
}

function initGalleryAndLightbox() {
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const tiles = Array.from(document.querySelectorAll(".gallery-tile"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      tiles.forEach((tile) => {
        const show = filter === "all" || tile.dataset.cat === filter;
        tile.hidden = !show;
      });
    });
  });

  if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) return;

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.style.overflow = "";
  };

  tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      lightboxImg.src = tile.dataset.src || "";
      lightboxImg.alt = tile.dataset.caption || "Roofing project photograph";
      lightboxCaption.textContent = tile.dataset.caption || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

function initAreasFilter() {
  const container = document.getElementById("areas-tags");
  const input = document.getElementById("area-search");
  const countEl = document.getElementById("areas-count");
  const datalist = document.getElementById("yorkshire-areas-list");

  if (datalist) {
    datalist.innerHTML = AREAS_COVERED.map((area) => `<option value="${area}"></option>`).join("");
  }

  if (!container || !countEl) return;

  const render = (query = "") => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? AREAS_COVERED.filter((area) => area.toLowerCase().includes(q))
      : AREAS_COVERED;

    container.innerHTML = matches.length
      ? matches.map((area) => `<span class="area-chip">${area}</span>`).join("")
      : `<span class="area-chip">No exact town match — call 0113 2644 705 to confirm Yorkshire coverage.</span>`;

    countEl.textContent = q
      ? `Showing ${matches.length} of ${AREAS_COVERED.length} areas covered`
      : `Covering ${AREAS_COVERED.length} towns & suburbs across Leeds & Yorkshire`;
  };

  render();
  if (input) {
    input.addEventListener("input", () => render(input.value));
  }
}

function initQuotationForm() {
  const form = document.getElementById("quote-form");
  const serviceInput = document.getElementById("input-service");
  const postcodeInput = document.getElementById("input-postcode");
  const firstInput = document.getElementById("input-first-name");
  const lastInput = document.getElementById("input-last-name");
  const phoneInput = document.getElementById("input-phone");
  const emailInput = document.getElementById("input-email");
  const commentInput = document.getElementById("input-comment");

  const errService = document.getElementById("err-service");
  const errPostcode = document.getElementById("err-postcode");
  const errFirst = document.getElementById("err-first");
  const errLast = document.getElementById("err-last");
  const errPhone = document.getElementById("err-phone");
  const errEmail = document.getElementById("err-email");
  const errComment = document.getElementById("err-comment");
  const feedback = document.getElementById("form-feedback");

  if (
    !form || !serviceInput || !postcodeInput || !firstInput ||
    !lastInput || !phoneInput || !emailInput || !commentInput || !feedback
  ) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const service = serviceInput.value.trim();
    const postcode = postcodeInput.value.trim();
    const first = firstInput.value.trim();
    const last = lastInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const comment = commentInput.value.trim();

    [errService, errPostcode, errFirst, errLast, errPhone, errEmail, errComment].forEach((el) => {
      if (el) el.textContent = "";
    });
    feedback.hidden = true;

    let valid = true;

    if (!service) {
      if (errService) errService.textContent = "Please select a roofing service.";
      valid = false;
    }

    if (postcode.length < 2) {
      if (errPostcode) errPostcode.textContent = "Please enter your postcode or town.";
      valid = false;
    }

    if (!first) {
      if (errFirst) errFirst.textContent = "Enter your first name.";
      valid = false;
    }

    if (!last) {
      if (errLast) errLast.textContent = "Enter your last name.";
      valid = false;
    }

    if (phone.replace(/\D/g, "").length < 7) {
      if (errPhone) errPhone.textContent = "Enter a valid phone number.";
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errEmail) errEmail.textContent = "Enter a valid email address.";
      valid = false;
    }

    if (comment.length < 6) {
      if (errComment) errComment.textContent = "Add brief project or quote details.";
      valid = false;
    }

    if (!valid) return;

    const mailSubject = encodeURIComponent(`Get Quote: ${service} (${postcode}) — ${first} ${last}`);
    const mailBody = encodeURIComponent(
      `Service Required: ${service}\n` +
      `Postcode / Area: ${postcode}\n` +
      `Name: ${first} ${last}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n\n` +
      `Project Details:\n${comment}`
    );
    const mailHref = `mailto:info@alroofingleeds.co.uk?subject=${mailSubject}&body=${mailBody}`;

    feedback.innerHTML = "";
    const msgTitle = document.createElement("strong");
    msgTitle.textContent = `Quote request ready for ${service} (${postcode}).`;

    const msgCopy = document.createElement("p");
    msgCopy.style.margin = "8px 0 0";
    msgCopy.append(`Thank you, ${first}. Click to `);
    const mailLink = document.createElement("a");
    mailLink.href = mailHref;
    mailLink.textContent = "send your quote brief to info@alroofingleeds.co.uk";
    msgCopy.appendChild(mailLink);
    msgCopy.append(" or call ");
    const telLink = document.createElement("a");
    telLink.href = "tel:01132644705";
    telLink.textContent = "0113 2644 705";
    msgCopy.appendChild(telLink);
    msgCopy.append(".");

    feedback.appendChild(msgTitle);
    feedback.appendChild(msgCopy);
    feedback.hidden = false;
    form.reset();
  });
}
