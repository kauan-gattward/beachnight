/**
 * Beach Night Itacaré — ajustes rápidos
 * --------------------------------------
 * 1) Próxima edição: preencha NEXT_EDITION quando a data for oficial.
 *    Enquanto dateLabel e lineup estiverem vazios, a página mostra
 *    "Próxima edição em breve, fique ligado no Instagram".
 *    Não invente preço: use priceLabel só com valor confirmado.
 *
 * 2) WhatsApp: deixe WHATSAPP_NUMBER vazio para esconder o botão.
 *    Para mostrar, use só dígitos com DDI, por exemplo "5573999999999".
 */
const WHATSAPP_NUMBER = "";

const NEXT_EDITION = {
  dateLabel: "",
  dateISO: "",
  start: "22h",
  end: "05h",
  lineup: [],
  ticketUrl: "",
  priceLabel: "",
  note: ""
};

const SITE = {
  instagram: "https://www.instagram.com/beachnightitc",
  instagramHandle: "@beachnightitc",
  tickets: "https://coraiseventos.com"
};

(function () {
  "use strict";

  const text = (value) => (typeof value === "string" ? value.trim() : "");

  const externalLink = (href, label, className, dataAttr) => {
    const link = document.createElement("a");
    link.className = className;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (dataAttr) link.setAttribute(dataAttr, "");
    link.append(document.createTextNode(label));
    const hint = document.createElement("span");
    hint.className = "sr-only";
    hint.textContent = " (abre em uma nova aba)";
    link.append(hint);
    return link;
  };

  function renderNextEdition() {
    const card = document.querySelector("[data-proxima]");
    if (!card) return;

    const dateLabel = text(NEXT_EDITION.dateLabel);
    const dateISO = text(NEXT_EDITION.dateISO);
    const lineup = Array.isArray(NEXT_EDITION.lineup)
      ? NEXT_EDITION.lineup.map(text).filter(Boolean)
      : [];
    const note = text(NEXT_EDITION.note);
    const price = text(NEXT_EDITION.priceLabel);
    const start = text(NEXT_EDITION.start) || "22h";
    const end = text(NEXT_EDITION.end) || "05h";
    const ticket = text(NEXT_EDITION.ticketUrl) || SITE.tickets;

    document.querySelectorAll("[data-ticket]").forEach((link) => {
      link.href = ticket;
    });

    if (!dateLabel && lineup.length === 0) return;

    card.replaceChildren();
    card.classList.add("is-announced");

    const kicker = document.createElement("p");
    kicker.className = "ticket-kicker";
    kicker.textContent = "Data confirmada";
    card.append(kicker);

    const title = document.createElement("p");
    title.className = "ticket-title";
    if (dateLabel) {
      const time = document.createElement("time");
      if (dateISO) time.dateTime = dateISO;
      time.textContent = dateLabel;
      title.append(time);
    } else {
      title.textContent = "Line-up da próxima Beach Night";
    }
    card.append(title);

    const when = document.createElement("p");
    when.className = "ticket-meta";
    when.textContent = start + " às " + end + " · Cabana Corais, Praia da Concha";
    card.append(when);

    if (lineup.length) {
      const list = document.createElement("ul");
      list.className = "ticket-lineup";
      lineup.forEach((name) => {
        const item = document.createElement("li");
        item.textContent = name;
        list.append(item);
      });
      card.append(list);
    }

    if (price) {
      const priceEl = document.createElement("p");
      priceEl.className = "ticket-price";
      priceEl.textContent = price;
      card.append(priceEl);
    }

    if (note) {
      const noteEl = document.createElement("p");
      noteEl.className = "ticket-note";
      noteEl.textContent = note;
      card.append(noteEl);
    }

    const actions = document.createElement("div");
    actions.className = "cta-row";
    actions.append(
      externalLink(ticket, "Garantir ingresso", "btn btn-primary", "data-ticket"),
      externalLink(SITE.instagram, "Seguir no Instagram", "btn btn-ghost"),
      externalLink("https://wa.me/", "Chamar no WhatsApp", "btn btn-whats", "data-whatsapp")
    );
    const whats = actions.querySelector("[data-whatsapp]");
    if (whats) whats.hidden = true;
    card.append(actions);
  }

  function setupWhatsapp() {
    const digits = String(WHATSAPP_NUMBER).replace(/\D/g, "");
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
      if (!digits) {
        link.hidden = true;
        return;
      }
      link.href = "https://wa.me/" + digits;
      link.hidden = false;
    });
  }

  function setupNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const menu = document.querySelector("[data-menu]");
    if (!toggle || !menu) return;

    const label = toggle.querySelector(".sr-only");
    const close = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (label) label.textContent = "Abrir menu";
    };
    const open = () => {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      if (label) label.textContent = "Fechar menu";
      const first = menu.querySelector("a");
      if (first) first.focus();
    };

    toggle.addEventListener("click", () => {
      if (menu.classList.contains("is-open")) close();
      else open();
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 999px)").matches) close();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setupReveal() {
    document.querySelectorAll("[data-stagger]").forEach((group) => {
      [...group.children].forEach((child, index) => {
        child.classList.add("reveal");
        child.style.setProperty("--d", String(index));
      });
    });
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
  }

  function setupLightbox() {
    const dialog = document.querySelector("[data-lightbox]");
    const buttons = Array.from(document.querySelectorAll("[data-photo]"));
    if (!dialog || !buttons.length) return;

    const image = dialog.querySelector("img");
    const source = dialog.querySelector("source");
    const caption = dialog.querySelector("[data-lightbox-caption]");
    const counter = dialog.querySelector("[data-lightbox-count]");
    let index = 0;

    const paint = (next) => {
      index = (next + buttons.length) % buttons.length;
      const button = buttons[index];
      const webp = button.getAttribute("data-webp");
      const jpg = button.getAttribute("data-jpg");
      const inline = button.querySelector("img");
      const alt = button.getAttribute("data-alt") || (inline ? inline.alt : "") || "";
      if (source && webp) source.srcset = webp;
      image.src = jpg || webp || "";
      image.alt = alt;
      if (caption) caption.textContent = alt;
      if (counter) counter.textContent = index + 1 + " / " + buttons.length;
    };

    const go = (next) => {
      const open = dialog.open || dialog.hasAttribute("open");
      if (!open || reduceMotion) {
        paint(next);
        if (!open) {
          if (typeof dialog.showModal === "function") dialog.showModal();
          else dialog.setAttribute("open", "");
        }
        return;
      }
      image.classList.add("is-fading");
      window.setTimeout(() => {
        paint(next);
        image.classList.remove("is-fading");
      }, 180);
    };

    buttons.forEach((button, buttonIndex) => {
      button.addEventListener("click", () => go(buttonIndex));
    });

    const closeLightbox = () => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    };

    dialog.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);
    dialog.querySelector("[data-lightbox-prev]").addEventListener("click", () => go(index - 1));
    dialog.querySelector("[data-lightbox-next]").addEventListener("click", () => go(index + 1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeLightbox();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      }
    });

    let touchX = 0;
    dialog.addEventListener("touchstart", (event) => {
      touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    dialog.addEventListener("touchend", (event) => {
      const dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) < 40) return;
      if (dx < 0) go(index + 1);
      else go(index - 1);
    }, { passive: true });

    dialog.addEventListener("close", () => {
      image.removeAttribute("src");
      if (source) source.removeAttribute("srcset");
    });
  }

  function setupYear() {
    const slot = document.querySelector("[data-year]");
    if (slot) slot.textContent = String(new Date().getFullYear());
  }

  function setupScroll() {
    const header = document.querySelector(".site-header");
    const bar = document.querySelector("[data-progress]");
    const ken = document.querySelector(".ken");
    const hero = document.querySelector(".hero");
    const parallax = !reduceMotion && window.matchMedia("(min-width: 1000px)").matches;
    let heroOn = true;
    if (parallax && hero && "IntersectionObserver" in window) {
      const watch = new IntersectionObserver(([entry]) => {
        heroOn = entry.isIntersecting;
      });
      watch.observe(hero);
    }
    let frame = 0;
    const draw = () => {
      frame = 0;
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      if (header) header.classList.toggle("is-scrolled", y > 16);
      if (parallax && heroOn && ken) {
        ken.style.transform = "translate3d(0," + Math.min(22, y * 0.08).toFixed(1) + "px,0)";
      }
    };
    window.addEventListener("scroll", () => {
      if (frame) return;
      frame = window.requestAnimationFrame(draw);
    }, { passive: true });
    draw();
  }

  function setupSpy() {
    const links = [...document.querySelectorAll(".nav-link")];
    if (!links.length || !("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = "#" + entry.target.id;
        links.forEach((link) => {
          if (link.getAttribute("href") === hash) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 });
    links.forEach((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section) spy.observe(section);
    });
  }

  function setupTilt() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".gallery .photo-btn, .vibe-card, .dj-card, .editions li").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function setupRipple() {
    if (reduceMotion) return;
    document.querySelectorAll(".btn, .lb-btn").forEach((button) => {
      button.addEventListener("pointerdown", (event) => {
        const rect = button.getBoundingClientRect();
        const dot = document.createElement("span");
        dot.className = "ripple";
        dot.style.left = (event.clientX - rect.left) + "px";
        dot.style.top = (event.clientY - rect.top) + "px";
        button.append(dot);
        dot.addEventListener("animationend", () => dot.remove());
      });
    });
  }

  function setupSlideshow() {
    if (reduceMotion || !window.matchMedia("(min-width: 1000px)").matches) return;
    const ken = document.querySelector(".ken");
    if (!ken) return;
    const sources = [...document.querySelectorAll(".film img")]
      .map((img) => img.currentSrc || img.getAttribute("src"))
      .filter(Boolean)
      .slice(0, 4);
    if (sources.length < 2) return;
    const stack = document.createElement("span");
    stack.className = "hero-slides";
    stack.setAttribute("aria-hidden", "true");
    const frames = sources.map((src) => {
      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.src = src;
      stack.append(img);
      return img;
    });
    ken.append(stack);
    let cursor = 0;
    let timer = 0;
    const step = () => {
      frames.forEach((img, i) => img.classList.toggle("is-on", i === cursor));
      cursor = (cursor + 1) % frames.length;
    };
    const start = () => {
      if (timer) return;
      timer = window.setInterval(step, 4600);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    window.setTimeout(start, 2800);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });
  }

  document.documentElement.classList.add("js");
  renderNextEdition();
  setupWhatsapp();
  setupNav();
  setupReveal();
  setupLightbox();
  setupYear();
  setupScroll();
  setupSpy();
  setupTilt();
  setupRipple();
  window.addEventListener("load", setupSlideshow);
})();
