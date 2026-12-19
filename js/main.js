(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let custom = null; // composition issue du configurateur, jointe à la commande
  const prix = (n) => `${n}\u00a0${CONFIG.devise}`;
  const placeholder = (theme, seed, label) =>
    `${artSVG(theme, seed)}<span class="ph-tag">${label}</span>`;

  /* ---------- Décor ---------- */
  $("#textureArt").innerHTML = CONFIG.imageTexture
    ? `<img src="${esc(CONFIG.imageTexture)}" alt="" loading="lazy">`
    : placeholder("texture", 3, "Collection à venir");
  const optional = (sel, src, alt) => {
    const el = $(sel);
    if (src) el.innerHTML = `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
    else el.remove();
  };
  optional("#galleryBanner", CONFIG.imageGalerie, "Cinq petites toiles alignées sur un mur clair, au-dessus d'un banc en bois");
  optional("#orderImage", CONFIG.imageCommande, "Une toile emballée avec soin dans du papier kraft, nouée d'une ficelle");
  $("#portrait").innerHTML = CONFIG.portrait
    ? `<img src="${esc(CONFIG.portrait)}" alt="Une toile de mer de nuit en cours de peinture sur un chevalet" loading="lazy">`
    : `${artSVG("voie", 11)}<span class="ph-tag">Portrait à venir</span>`;
  $("#year").textContent = new Date().getFullYear();
  $$("#fbLink, #fbLink2, #fbLink3").forEach((a) => (a.href = CONFIG.facebook));
  if (CONFIG.email) $$("#mailLink, #mailLink2").forEach((a) => {
    a.href = `mailto:${CONFIG.email}`;
    if (a.id === "mailLink") a.textContent = CONFIG.email;
  });
  else $$("#contactMail, #mailLink2").forEach((el) => el.remove());
  const modelArt = (m) => (m.image ? `<img src="${esc(m.image)}" alt="">` : artSVG(m.theme, MODELES.indexOf(m) + 31));

  /* ---------- Accueil : carrousel de mises en situation ---------- */
  (function hero() {
    const root = $("#hero"), track = $("#heroSlides"), dots = $("#heroDots"), playBtn = $("#heroPlay");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = ACCUEIL.length;
    track.innerHTML = ACCUEIL.map((sl, i) => {
      const m = MODELES.find((x) => x.id === sl.modele) || MODELES[0], c = sl.cadre;
      const hang = c ? `<div class="hang" style="--x:${c.x}%;--y:${c.y}%;--w:${c.l}%;--r:${c.ratio};--xm:${(((c.x / 100 - sl.mobileX) * 16) / 7.2 * 100).toFixed(2)}%;--wm:${((c.l * 16) / 7.2).toFixed(2)}%">${modelArt(m)}</div>` : "";
      return `<div class="slide${i ? "" : " active"}" role="group" aria-roledescription="diapositive" aria-label="${i + 1} sur ${n} : ${esc(m.titre)}"${i ? ' aria-hidden="true"' : ""}>
        <div class="scene"><picture>
          <source media="(max-width: 700px)" srcset="${esc(sl.photoMobile || sl.photo)}">
          <img src="${esc(sl.photo)}" alt="${esc(sl.alt)}, avec la toile « ${esc(m.titre)} » au mur" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
        </picture>${hang}</div></div>`;
    }).join("");
    dots.innerHTML = ACCUEIL.map((_, i) => `<button type="button" aria-label="Diapositive ${i + 1}"></button>`).join("");
    const slides = $$(".slide", track), dotEls = $$("button", dots);
    let cur = 0, timer = null, playing = !reduce;
    const go = (i) => {
      cur = (i + n) % n;
      slides.forEach((s, k) => {
        s.classList.toggle("active", k === cur);
        k === cur ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true");
      });
      dotEls.forEach((d, k) => (k === cur ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
      const m = MODELES.find((x) => x.id === ACCUEIL[cur].modele) || MODELES[0];
      $("#heroCapTitle").textContent = m.titre;
      $("#heroCapMeta").textContent = `${THEMES[m.theme]} · ${m.format} · dès ${prix(m.prixImpression)}`;
      $("#heroCapLink").dataset.cfg = m.id;
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { stop(); if (playing) timer = setInterval(() => go(cur + 1), 6500); };
    const setPlaying = (v) => {
      playing = v;
      playBtn.classList.toggle("paused", !v);
      playBtn.setAttribute("aria-label", v ? "Mettre le défilement en pause" : "Relancer le défilement");
      track.setAttribute("aria-live", v ? "off" : "polite");
      start();
    };
    $("#heroPrev").addEventListener("click", () => { go(cur - 1); start(); });
    $("#heroNext").addEventListener("click", () => { go(cur + 1); start(); });
    dots.addEventListener("click", (e) => { const k = dotEls.indexOf(e.target); if (k > -1) { go(k); start(); } });
    playBtn.addEventListener("click", () => setPlaying(!playing));
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { go(cur - 1); start(); }
      if (e.key === "ArrowRight") { go(cur + 1); start(); }
    });
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    let x0 = null;
    track.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    track.addEventListener("pointerup", (e) => {
      if (x0 !== null && Math.abs(e.clientX - x0) > 45) { go(cur + (e.clientX < x0 ? 1 : -1)); start(); }
      x0 = null;
    });
    go(0);
    setPlaying(playing);
  })();

  /* ---------- Logo (monogramme de secours si le fichier manque) ---------- */
  const logo = new Image();
  logo.onload = () => {
    const mark = $("#brandMark");
    mark.classList.add("has-logo");
    mark.innerHTML = "";
    logo.alt = "";
    mark.appendChild(logo);
  };
  logo.src = CONFIG.logoMark || CONFIG.logo;
  const footLogo = $("#footLogo");
  footLogo.onerror = () => footLogo.remove();
  footLogo.src = CONFIG.logo;

  /* ---------- Navigation ---------- */
  const nav = $("#nav"), toggle = $("#navToggle");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Galerie ---------- */
  const gallery = $("#gallery"), filters = $("#filters");
  const usedThemes = Object.keys(THEMES).filter((t) => GALERIE.some((g) => g.theme === t));
  const filterList = [["tous", "Tout"], ...usedThemes.map((t) => [t, THEMES[t]]), ["video", "Vidéos"]];
  filters.innerHTML = filterList
    .map(([k, l], i) => `<button type="button" class="chip${i ? "" : " active"}" data-filter="${k}" aria-pressed="${!i}">${esc(l)}</button>`)
    .join("");

  const mediaThumb = (g, i) => {
    if (g.type === "video") {
      if (g.poster) return `<img src="${esc(g.poster)}" alt="${esc(g.titre)}" loading="lazy">`;
      if (g.src) return `<video src="${esc(g.src)}#t=0.1" muted playsinline preload="metadata"></video>`;
      return placeholder(g.theme, i + 1, "Vidéo à venir");
    }
    return g.src ? `<img src="${esc(g.src)}" alt="${esc(g.titre)}" loading="lazy">` : placeholder(g.theme, i + 1, "Photo à venir");
  };
  gallery.innerHTML = GALERIE.map((g, i) => `
    <button type="button" class="tile reveal${[0, 3, 6, 9].includes(i % 12) ? " tall" : ""}" data-i="${i}" data-theme="${g.theme}" data-type="${g.type}">
      ${mediaThumb(g, i)}
      ${g.type === "video" ? '<span class="play" aria-hidden="true"></span>' : ""}
      <span class="tile-cap"><em>${esc(THEMES[g.theme] || "")}${g.type === "video" ? " · Vidéo" : ""}</em>${esc(g.titre)}</span>
    </button>`).join("");

  let visible = GALERIE.map((_, i) => i);
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    const k = b.dataset.filter;
    $$(".chip", filters).forEach((c) => {
      c.classList.toggle("active", c === b);
      c.setAttribute("aria-pressed", c === b);
    });
    visible = [];
    $$(".tile", gallery).forEach((t) => {
      const show = k === "tous" || (k === "video" ? t.dataset.type === "video" : t.dataset.theme === k);
      t.hidden = !show;
      if (show) visible.push(+t.dataset.i);
    });
  });

  /* ---------- Visionneuse ---------- */
  const lb = $("#lightbox"), stage = $("#lbStage"), cap = $("#lbCaption");
  let current = 0;
  const show = (i) => {
    current = i;
    const g = GALERIE[i];
    if (g.type === "video" && g.src)
      stage.innerHTML = `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ""} controls autoplay playsinline></video>`;
    else if (g.type === "photo" && g.src) stage.innerHTML = `<img src="${esc(g.src)}" alt="${esc(g.titre)}">`;
    else stage.innerHTML = `<div class="lb-ph">${placeholder(g.theme, i + 1, g.type === "video" ? "Vidéo à venir" : "Photo à venir")}</div>`;
    cap.innerHTML = `<em>${esc(THEMES[g.theme] || "")}</em> ${esc(g.titre)}`;
  };
  const step = (d) => {
    const p = visible.indexOf(current);
    show(visible[(p + d + visible.length) % visible.length]);
  };
  gallery.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t) return;
    show(+t.dataset.i);
    lb.showModal();
  });
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => e.target === lb && lb.close());
  lb.addEventListener("close", () => (stage.innerHTML = ""));
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Modèles ---------- */
  $("#models").innerHTML = MODELES.map((m, i) => `
    <article class="model">
      <div class="model-img">
        ${m.image ? `<img src="${esc(m.image)}" alt="${esc(m.titre)}" loading="lazy">` : placeholder(m.theme, i + 31, "Photo à venir")}
      </div>
      <div class="model-body">
        <p class="model-num">N° ${String(i + 1).padStart(2, "0")} · ${esc(THEMES[m.theme] || "")}</p>
        <h3>${esc(m.titre)}</h3>
        <p class="model-desc">${esc(m.description)}</p>
        <p class="model-format">${esc(m.format)}</p>
        <div class="offers">
          <a class="offer" href="#commande" data-model="${m.id}" data-version="impression">
            <span>Impression d'art</span><strong>${prix(m.prixImpression)}</strong>
          </a>
          <a class="offer offer-toile" href="#commande" data-model="${m.id}" data-version="toile">
            <span>Toile peinte à la main<small>sur commande</small></span><strong>${prix(m.prixToile)}</strong>
          </a>
        </div>
        <a class="model-custom" href="#configurateur" data-cfg="${m.id}">Personnaliser ce modèle</a>
      </div>
    </article>`).join("");

  /* ---------- Modèles : carrousel horizontal ---------- */
  (function modelsCarousel() {
    const track = $("#models"), prev = $("#modelsPrev"), next = $("#modelsNext");
    const stepW = () => { const c = $(".model", track); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300; };
    const move = (d) => track.scrollBy({ left: d * stepW() * (innerWidth > 900 ? 2 : 1), behavior: "smooth" });
    const sync = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
    };
    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    track.addEventListener("keydown", (e) => {
      if (e.target !== track) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
    });
    // Glisser à la souris
    let down = false, startX = 0, startL = 0, moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startL = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) { moved = true; track.classList.add("dragging"); }
      if (moved) track.scrollLeft = startL - dx;
    });
    window.addEventListener("pointerup", () => { down = false; setTimeout(() => track.classList.remove("dragging"), 0); });
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    track.addEventListener("dragstart", (e) => e.preventDefault());
    sync();
  })();

  /* ---------- Formulaire ---------- */
  const form = $("#orderForm"), fType = $("#f-type"), fModele = $("#f-modele"), fVersion = $("#f-version");
  const recap = $("#recap"), modelFields = $("#modelFields"), err = $("#formError"), done = $("#formDone");
  fModele.innerHTML = MODELES.map((m) => `<option value="${m.id}">${esc(m.titre)} — ${esc(m.format)}</option>`).join("");

  const updateForm = () => {
    const isModel = fType.value === "modele";
    modelFields.hidden = !isModel;
    recap.hidden = !isModel;
    if (custom && custom.modele !== fModele.value) custom = null;
    $("#customBox").hidden = !(isModel && custom);
    if (custom) $("#customText").textContent = custom.lignes.join("\n");
    if (!isModel) return;
    const m = MODELES.find((x) => x.id === fModele.value);
    const toile = fVersion.value === "toile";
    recap.innerHTML = `<span>${esc(m.titre)} · ${esc(m.format)} · ${toile ? "toile peinte à la main" : "impression d'art"}</span><strong>${prix(toile ? m.prixToile : m.prixImpression)}</strong>`;
  };
  [fType, fModele, fVersion].forEach((el) => el.addEventListener("change", updateForm));
  updateForm();

  document.addEventListener("click", (e) => {
    const offer = e.target.closest("[data-model]");
    const typed = e.target.closest("a[data-type]");
    if (offer) {
      fType.value = "modele";
      fModele.value = offer.dataset.model;
      fVersion.value = offer.dataset.version;
    } else if (typed) fType.value = typed.dataset.type;
    else return;
    done.hidden = true;
    updateForm();
  });

  const buildMessage = (d) => {
    const typeLabel = fType.options[fType.selectedIndex].text;
    const lines = [`Demande : ${typeLabel}`];
    if (d.type === "modele") {
      const m = MODELES.find((x) => x.id === d.modele);
      const toile = d.version === "toile";
      lines.push(`Modèle : ${m.titre} (${m.format})`, `Version : ${toile ? "Toile peinte à la main" : "Impression d'art"} — ${toile ? m.prixToile : m.prixImpression} ${CONFIG.devise}`);
    }
    if (d.type === "modele" && custom) lines.push("Personnalisation :", ...custom.lignes.map((l) => `  - ${l}`));
    lines.push(`Nom : ${d.nom}`, `E-mail : ${d.email}`);
    if (d.tel) lines.push(`Téléphone : ${d.tel}`);
    if (d.message) lines.push("", d.message);
    return lines.join("\n");
  };

  const showDone = (title, text, msg, actions = "") => {
    $("#doneTitle").textContent = title;
    $("#doneText").textContent = text;
    const pre = $("#doneMsg");
    pre.hidden = !msg;
    pre.textContent = msg || "";
    $("#doneActions").innerHTML = actions;
    done.hidden = false;
    done.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    Object.keys(d).forEach((k) => (d[k] = d[k].trim()));
    err.hidden = true;
    if (!d.nom || !/^\S+@\S+\.\S+$/.test(d.email)) {
      err.textContent = "Merci d'indiquer votre nom et une adresse e-mail valide pour qu'Andria puisse vous répondre.";
      err.hidden = false;
      (d.nom ? $("#f-email") : $("#f-nom")).focus();
      return;
    }
    const msg = buildMessage(d);
    const subject = `Andria Studio — ${fType.options[fType.selectedIndex].text}`;

    if (CONFIG.formEndpoint) {
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...d, personnalisation: custom ? custom.lignes.join(" | ") : "", _subject: subject, resume: msg }),
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        custom = null;
        updateForm();
        showDone("Merci, votre demande est envoyée.", "Andria vous répondra personnellement très bientôt.");
      } catch {
        err.textContent = "L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez, ou écrivez-nous par e-mail ou sur Facebook.";
        err.hidden = false;
      }
      btn.disabled = false;
      return;
    }
    if (CONFIG.email) {
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
      showDone("Votre e-mail est prêt.", "Votre messagerie vient de s'ouvrir avec la demande pré-remplie : il ne reste qu'à l'envoyer. Si rien ne s'est ouvert, copiez le message ci-dessous.", msg,
        `<button type="button" class="btn btn-line" id="copyMsg">Copier le message</button>`);
      return;
    }
    showDone("Votre demande est prête.", "Copiez ce message et envoyez-le à Andria Studio sur Facebook : elle vous répondra personnellement.", msg,
      `<button type="button" class="btn btn-gold" id="copyMsg">Copier le message</button>
       <a class="btn btn-line" href="${esc(CONFIG.facebook)}" target="_blank" rel="noopener">Ouvrir la page Facebook</a>`);
  });

  done.addEventListener("click", async (e) => {
    if (e.target.id !== "copyMsg") return;
    const text = $("#doneMsg").textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const r = document.createRange();
      r.selectNodeContents($("#doneMsg"));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      document.execCommand("copy");
    }
    e.target.textContent = "Message copié ✓";
  });

  /* ---------- Configurateur ---------- */
  const AMBIANCES = [
    { id: "originale", nom: "Originale", filtre: "none", pastille: "linear-gradient(135deg,#13254a,#f1dfb4)" },
    { id: "bleu", nom: "Bleu profond", filtre: "hue-rotate(-12deg) saturate(1.3) brightness(.9)", pastille: "#16306b" },
    { id: "emeraude", nom: "Émeraude", filtre: "hue-rotate(-60deg) saturate(1.1)", pastille: "#1f7a63" },
    { id: "violet", nom: "Violet", filtre: "hue-rotate(45deg) saturate(1.1)", pastille: "#5b3a9a" },
    { id: "rose", nom: "Rose aurore", filtre: "hue-rotate(95deg) saturate(.9) brightness(1.05)", pastille: "#b0457f" },
    { id: "or", nom: "Or chaud", filtre: "sepia(.6) saturate(1.5) hue-rotate(-10deg)", pastille: "#b98a3a" },
    { id: "nb", nom: "Noir & blanc", filtre: "grayscale(1) contrast(1.1)", pastille: "linear-gradient(135deg,#111,#ddd)" },
  ];
  const FONDS = [
    { id: "oeuvre", nom: "Sur l'œuvre", couleur: null, texte: "#f3ecdf", pastille: "linear-gradient(135deg,#0c1836,#3a2a5c)" },
    { id: "ivoire", nom: "Bandeau ivoire", couleur: "#f4eee3", texte: "#141a2c" },
    { id: "sable", nom: "Bandeau sable", couleur: "#d9c7a6", texte: "#141a2c" },
    { id: "nuit", nom: "Bandeau nuit", couleur: "#0a0f1f", texte: "#dcbf85" },
    { id: "libre", nom: "Autre couleur", couleur: "#27455c", texte: "#f3ecdf", libre: true },
  ];
  const COULEURS = [
    { id: "ivoire", nom: "Ivoire", couleur: "#f3ecdf" },
    { id: "or", nom: "Or", couleur: "#dcbf85" },
    { id: "blanc", nom: "Blanc", couleur: "#ffffff" },
    { id: "nuit", nom: "Bleu nuit", couleur: "#141a2c" },
    { id: "libre", nom: "Autre couleur", couleur: "#8fd6c0", libre: true },
  ];
  const POLICES = [
    { id: "elegante", nom: "Élégante", famille: '"Cormorant Garamond", serif', poids: 500, echelle: 1 },
    { id: "italique", nom: "Italique", famille: '"Cormorant Garamond", serif', poids: 500, style: "italic", echelle: 1 },
    { id: "classique", nom: "Classique", famille: '"Playfair Display", serif', poids: 500, echelle: 0.82 },
    { id: "manuscrite", nom: "Manuscrite", famille: '"Great Vibes", cursive', poids: 400, echelle: 1.2 },
    { id: "moderne", nom: "Moderne", famille: '"Jost", sans-serif', poids: 400, echelle: 0.6, capitales: true },
  ];
  const applyFont = (el, p) => {
    el.style.fontFamily = p.famille;
    el.style.fontWeight = p.poids;
    el.style.fontStyle = p.style || "normal";
    el.style.textTransform = p.capitales ? "uppercase" : "none";
    el.style.letterSpacing = p.capitales ? ".16em" : "normal";
  };
  const POSITIONS = [["haut", "En haut"], ["centre", "Au centre"], ["bas", "En bas"]];
  const VERSIONS = [["impression", "Impression d'art"], ["toile", "Toile peinte à la main"]];

  const cfg = { modele: MODELES[0].id, ambiance: "originale", fond: "oeuvre", l1: "", l2: "", position: "bas", police: "elegante", couleur: "ivoire", version: "impression" };
  const cModele = $("#c-modele"), cArt = $("#cfgArt"), cCanvas = $("#cfgCanvas"), cText = $("#cfgText");
  cModele.innerHTML = fModele.innerHTML;
  const byId = (list, id) => list.find((x) => x.id === id);

  const swatches = (el, list, key) => {
    el.innerHTML = list.map((o) => o.libre
      ? `<label class="swatch swatch-free" data-v="${o.id}" title="${esc(o.nom)}"><input type="color" value="${o.couleur}" aria-label="${esc(o.nom)}"><span style="background:${o.couleur}"></span></label>`
      : `<button type="button" class="swatch" data-v="${o.id}" title="${esc(o.nom)}" aria-label="${esc(o.nom)}"><span style="background:${o.pastille || o.couleur}"></span></button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-v]");
      if (!b) return;
      cfg[key] = b.dataset.v;
      if (key === "fond") cfg.couleur = COULEURS.find((c) => c.couleur === byId(FONDS, cfg.fond).texte)?.id || cfg.couleur;
      renderCfg();
    });
    el.addEventListener("input", (e) => {
      if (e.target.type !== "color") return;
      const o = byId(list, "libre");
      o.couleur = e.target.value;
      e.target.nextElementSibling.style.background = o.couleur;
      cfg[key] = "libre";
      renderCfg();
    });
  };
  const pills = (el, pairs, key) => {
    el.innerHTML = pairs.map(([v, l]) => `<button type="button" class="pill" data-v="${v}">${esc(l)}</button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-v]");
      if (!b) return;
      cfg[key] = b.dataset.v;
      renderCfg();
    });
  };
  swatches($("#cAmb"), AMBIANCES, "ambiance");
  swatches($("#cFond"), FONDS, "fond");
  swatches($("#cCol"), COULEURS, "couleur");
  pills($("#cPos"), POSITIONS, "position");
  pills($("#cVer"), VERSIONS, "version");
  pills($("#cFont"), POLICES.map((p) => [p.id, p.nom]), "police");
  $$("#cFont .pill").forEach((b) => {
    const p = byId(POLICES, b.dataset.v);
    applyFont(b, p);
    b.style.fontSize = `${(1.25 * p.echelle).toFixed(2)}rem`;
  });

  let cfgModelShown = null;
  function renderCfg() {
    const m = MODELES.find((x) => x.id === cfg.modele), i = MODELES.indexOf(m);
    const amb = byId(AMBIANCES, cfg.ambiance), fond = byId(FONDS, cfg.fond), col = byId(COULEURS, cfg.couleur), pol = byId(POLICES, cfg.police);
    if (cfgModelShown !== m.id) {
      cArt.innerHTML = m.image ? `<img src="${esc(m.image)}" alt="">` : artSVG(m.theme, i + 31);
      cfgModelShown = m.id;
    }
    cModele.value = m.id;
    cArt.firstElementChild.style.filter = amb.filtre;
    cCanvas.dataset.fond = fond.couleur ? "bandeau" : "oeuvre";
    cCanvas.dataset.pos = cfg.position;
    cCanvas.classList.toggle("no-text", !cfg.l1 && !cfg.l2 && !!fond.couleur === false);
    cText.style.background = fond.couleur || "";
    cText.style.color = col.couleur;
    const l1 = $("#cfgL1"), l2 = $("#cfgL2");
    l1.textContent = cfg.l1 || (cfg.l2 ? "" : "Votre texte ici");
    l1.classList.toggle("ghost", !cfg.l1 && !cfg.l2);
    l2.textContent = cfg.l2;
    applyFont(l1, pol);
    l1.style.fontSize = `${(9 * pol.echelle).toFixed(1)}cqw`;
    $("#cPos").hidden = !!fond.couleur;
    $("#cAmbName").textContent = amb.nom;
    $("#cFondName").textContent = fond.nom;
    $("#cColName").textContent = col.nom;
    [["#cAmb", cfg.ambiance], ["#cFond", cfg.fond], ["#cCol", cfg.couleur], ["#cPos", cfg.position], ["#cVer", cfg.version], ["#cFont", cfg.police]].forEach(([sel, v]) =>
      $$("[data-v]", $(sel)).forEach((b) => {
        b.classList.toggle("active", b.dataset.v === v);
        if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", b.dataset.v === v);
      }));
    const toile = cfg.version === "toile";
    $("#cSum").textContent = `${m.titre} · ${m.format} · ${toile ? "toile peinte à la main" : "impression d'art"}`;
    $("#cPrice").textContent = prix(toile ? m.prixToile : m.prixImpression);
  }
  cModele.addEventListener("change", () => { cfg.modele = cModele.value; renderCfg(); });
  $("#c-l1").addEventListener("input", (e) => { cfg.l1 = e.target.value.trim(); renderCfg(); });
  $("#c-l2").addEventListener("input", (e) => { cfg.l2 = e.target.value.trim(); renderCfg(); });
  renderCfg();

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cfg]");
    if (!a) return;
    cfg.modele = a.dataset.cfg;
    renderCfg();
  });

  $("#cOrder").addEventListener("click", () => {
    const amb = byId(AMBIANCES, cfg.ambiance), fond = byId(FONDS, cfg.fond), col = byId(COULEURS, cfg.couleur);
    const lignes = [
      `Ambiance : ${amb.nom}`,
      `Fond du texte : ${fond.nom}${fond.libre ? ` (${fond.couleur})` : ""}`,
      cfg.l1 || cfg.l2 ? `Texte : « ${[cfg.l1, cfg.l2].filter(Boolean).join(" » / « ")} »` : "Texte : aucun",
    ];
    if (cfg.l1 || cfg.l2) {
      lignes.push(`Police : ${byId(POLICES, cfg.police).nom}`, `Couleur du texte : ${col.nom} (${col.couleur})`);
      if (!fond.couleur) lignes.push(`Position du texte : ${POSITIONS.find((p) => p[0] === cfg.position)[1].toLowerCase()}`);
    }
    custom = { modele: cfg.modele, lignes };
    fType.value = "modele";
    fModele.value = cfg.modele;
    fVersion.value = cfg.version;
    done.hidden = true;
    updateForm();
  });
  $("#customClear").addEventListener("click", () => { custom = null; updateForm(); });

  /* ---------- Apparition au défilement ---------- */
  const els = $$(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));
})();
