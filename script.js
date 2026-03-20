const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function setYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

function navMobile() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    setOpen(open);
  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("is-open")) return;
    const t = e.target;
    if (!(t instanceof Node)) return;
    if (menu.contains(t) || toggle.contains(t)) return;
    setOpen(false);
  });

  $$(".nav__link", menu).forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });
}

function copyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  const toast = document.querySelector("[data-toast]");
  if (!btn) return;

  const email = btn.getAttribute("data-email") || "";
  const show = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.opacity = "1";
    window.clearTimeout(show._t);
    show._t = window.setTimeout(() => {
      toast.textContent = "";
      toast.style.opacity = "0.85";
    }, 1800);
  };

  btn.addEventListener("click", async () => {
    if (!email) return show("Add your email first.");
    try {
      await navigator.clipboard.writeText(email);
      show("Copied.");
    } catch {
      show("Copy failed (browser blocked).");
    }
  });
}

function filterChips() {
  const chips = $$(".chip[data-filter]");
  const grid = document.querySelector("[data-filter-grid]");
  if (!chips.length || !grid) return;

  const items = $$("[data-tags]", grid);
  const apply = (tag) => {
    items.forEach((el) => {
      const tags = (el.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
      const ok = tag === "all" ? true : tags.includes(tag);
      el.style.display = ok ? "" : "none";
    });
  };

  chips.forEach((c) => {
    c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("is-active"));
      c.classList.add("is-active");
      apply(c.getAttribute("data-filter") || "all");
    });
  });
}

function lightbox() {
  const dialog = document.querySelector("[data-lightbox]");
  const stage = document.querySelector("[data-lightbox-stage]");
  const openBtn = document.querySelector("[data-open-lightbox]");
  const closeBtn = document.querySelector("[data-close-lightbox]");
  const shots = $$("[data-shot]");

  if (!(dialog instanceof HTMLDialogElement) || !stage) return;

  const open = (index) => {
    const shot = shots[index] || null;
    stage.innerHTML = "";

    // If user later replaces shot buttons with <img>, we support it.
    const img = shot?.querySelector("img");
    if (img && img.src) {
      const big = new Image();
      big.src = img.src;
      big.alt = img.alt || "Gallery image";
      big.style.maxWidth = "100%";
      big.style.maxHeight = "70vh";
      big.style.borderRadius = "16px";
      big.style.border = "1px solid rgba(255,255,255,.12)";
      stage.appendChild(big);
    } else {
      const div = document.createElement("div");
      div.className = "lightbox__ph";
      div.textContent = "Replace gallery placeholders with images in index.html.";
      stage.appendChild(div);
    }

    dialog.showModal();
  };

  openBtn?.addEventListener("click", () => open(0));
  closeBtn?.addEventListener("click", () => dialog.close());

  shots.forEach((s, idx) => s.addEventListener("click", () => open(idx)));
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
}

setYear();
navMobile();
copyEmail();
filterChips();
lightbox();
