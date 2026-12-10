/* =========================================================
   Rémi Touton — Portfolio interactions
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  /* ---------- Loader ---------- */
  const loader = $("#loader");
  const start = Date.now();
  const finishLoading = () => {
    const wait = Math.max(0, 1500 - (Date.now() - start));
    window.setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      setTimeout(() => { loader.hidden = true; }, 700);
    }, prefersReduced ? 0 : wait);
  };
  document.body.classList.add("is-loading");
  if (document.readyState === "complete") finishLoading();
  else window.addEventListener("load", finishLoading, { once: true });
  // Safety net if an asset never resolves
  window.setTimeout(finishLoading, 3500);
  loader.addEventListener("click", () => {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
  });

  /* ---------- Custom Figma-like cursor ---------- */
  const cursor = $("#cursor");
  const cursorLabel = $("#cursorLabel");
  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;
  let cursorActive = false;

  const setCursorLabel = (text) => {
    if (cursorLabel.textContent !== text) cursorLabel.textContent = text;
  };

  if (finePointer && !prefersReduced && cursor) {
    root.classList.add("has-cursor");
    let introPlaying = false;

    const showCursor = () => cursor.classList.add("is-visible");
    window.addEventListener("mousemove", (e) => {
      if (introPlaying) { showCursor(); return; } // intro controls cursor position
      tx = e.clientX; ty = e.clientY;
      if (!cursorActive) { cx = tx; cy = ty; cursorActive = true; }
      showCursor();

      const target = e.target.closest("[data-cursor]");
      if (target) {
        const label = target.getAttribute("data-cursor");
        if (label && label !== "true") setCursorLabel(label);
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
        const t = e.target.closest("a, button, [role='button'], [data-radio], .work-row");
        setCursorLabel(t ? "Rémi · cliquer" : "Rémi");
      }
    }, { passive: true });

    window.addEventListener("mousedown", () => {
      cursor.classList.remove("is-click");
      void cursor.offsetWidth;
      cursor.classList.add("is-click");
      introPlaying = false;
    });

    document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
    window.addEventListener("blur", () => cursor.classList.remove("is-visible"));

    const renderCursor = () => {
      cx += (tx - cx) * (introPlaying ? 0.085 : 0.2);
      cy += (ty - cy) * (introPlaying ? 0.085 : 0.2);
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    // Signature intro: "Rémi" cursor builds the hero (Figma-like)
    const runIntro = () => {
      const hero = document.querySelector(".hero");
      if (!hero) return;
      const pts = [
        { sel: ".eyebrow", label: "Rémi" },
        { sel: ".hero__title .line:last-child .line__in", label: "Rémi · construit" },
        { sel: ".hero__lede", label: "Rémi · construit" },
        { sel: ".hero__actions .btn--primary", label: "Voir les projets" },
      ];
      const targets = pts.map(p => ({ el: document.querySelector(p.sel), label: p.label })).filter(p => p.el);
      if (!targets.length) return;
      introPlaying = true;
      cursorActive = true;
      showCursor();
      const startRect = hero.getBoundingClientRect();
      cx = startRect.left + startRect.width * 0.72;
      cy = startRect.top + startRect.height * 0.28;
      tx = cx; ty = cy;
      setCursorLabel("Rémi");
      let i = 0;
      const step = () => {
        if (!introPlaying || i >= targets.length) {
          introPlaying = false;
          setCursorLabel("Rémi");
          cursor.classList.remove("is-active");
          document.querySelectorAll('.is-building').forEach(n=>n.classList.remove('is-building'));
          return;
        }
        const t = targets[i++];
        const r = t.el.getBoundingClientRect();
        tx = Math.min(window.innerWidth - 40, r.left + Math.min(r.width * 0.7, r.width - 20));
        ty = Math.min(window.innerHeight - 40, r.top + r.height * 0.55);
        setCursorLabel(t.label);
        cursor.classList.add("is-active");
        t.el.classList.add('is-building');
        // small click pulse at destination
        setTimeout(() => {
          if (!introPlaying) return;
          cursor.classList.remove("is-click");
          void cursor.offsetWidth;
          cursor.classList.add("is-click");
          t.el.classList.remove('is-building');
        }, 420);
        setTimeout(step, 900);
      };
      setTimeout(step, 450);
      // safety stop
      setTimeout(() => { introPlaying = false; cursor.classList.remove("is-active"); }, 4500);
    };

    // Run intro after loader finishes
    window.addEventListener("load", () => {
      const delay = prefersReduced ? 0 : 1700;
      setTimeout(runIntro, delay);
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !prefersReduced) {
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.08;
        const y = (e.clientY - r.top - r.height / 2) * 0.14;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------- Scroll progress + header ---------- */
  const progressBar = $("#progressBar");
  const topbar = $("#topbar");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      if (progressBar) progressBar.style.width = `${p * 100}%`;
      if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Counters ---------- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (prefersReduced) { el.textContent = String(target); return; }
    const dur = 1000;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCounter(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
  };

  /* ---------- Copy to clipboard ---------- */
  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label || "Copié"} : ${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast(`${label || "Copié"} : ${text}`); }
      catch { showToast("Copie impossible sur ce navigateur"); }
      ta.remove();
    }
  };
  $$("[data-copy]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      copyText(el.dataset.copy, el.classList.contains("token") || el.classList.contains("sw") ? "Token copié" : "Copié");
    });
  });

  /* ---------- Design system tabs ---------- */
  const tabs = $$("[role='tab'][data-tab]");
  const panels = $$(".ds__panel");
  const dsHint = $("#dsHint");
  const hints = {
    colors: "Cliquez sur un token pour le copier",
    type: "Échelle typographique · 4 styles",
    space: "Base 4 · échelle géométrique",
    comp: "Composants réels · testez les états"
  };
  const activateTab = (tab) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((p) => {
      const match = p.id === tab.getAttribute("aria-controls");
      if (match) p.removeAttribute("hidden");
      else p.setAttribute("hidden", "");
    });
    if (dsHint) dsHint.textContent = hints[tab.dataset.tab] || "";
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      let next = i;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      activateTab(tabs[next]);
    });
  });

  /* ---------- Radio card / before-after ---------- */
  const radioSwitch = $("#radioSwitch");
  const radioDemo = $("#radioDemo");
  const radioSwitchText = $("#radioSwitchText");
  if (radioSwitch && radioDemo) {
    radioSwitch.addEventListener("click", () => {
      const isAfter = radioSwitch.getAttribute("aria-checked") !== "true";
      radioSwitch.setAttribute("aria-checked", String(isAfter));
      radioDemo.classList.toggle("is-after", isAfter);
      radioDemo.classList.toggle("is-before", !isAfter);
      radioSwitchText.textContent = isAfter ? "Après" : "Avant";
    });
    radioDemo.classList.add("is-after");
    $$("[data-radio]", radioDemo).forEach((card) => {
      card.addEventListener("click", () => {
        $$("[data-radio]", radioDemo).forEach((c) => c.classList.remove("is-selected"));
        card.classList.add("is-selected");
      });
    });
  }

  /* ---------- Work previews ---------- */
  const preview = $("#workPreview");
  const previewImg = $("#workPreviewImg");
  let previewOn = false;
  if (finePointer && !prefersReduced && preview) {
    $$(".work-row").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        previewImg.src = row.dataset.preview || "";
        const r = row.getBoundingClientRect();
        row.dataset.size = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        preview.classList.add("is-on");
        previewOn = true;
      });
      row.addEventListener("mousemove", (e) => {
        if (!previewOn) return;
        const w = preview.offsetWidth || 310;
        const x = Math.min(window.innerWidth - w / 2 - 12, Math.max(w / 2 + 12, e.clientX + 150));
        const y = Math.min(window.innerHeight - 130, Math.max(130, e.clientY + 20));
        preview.style.left = `${x}px`;
        preview.style.top = `${y}px`;
      });
      row.addEventListener("mouseleave", () => {
        preview.classList.remove("is-on");
        previewOn = false;
      });
    });
  }

  /* =========================================================
     Case studies
     ========================================================= */
  const CASES = {
    canopee: {
      slug: "canopee",
      kicker: "Design system · AXA France · Depuis 2023",
      title: "Canopée — le socle commun du B2C",
      intro: "Un design system unifié pour les parcours prospect et client : fondations, tokens, composants documentés et workflow de contribution entre designers et développeurs.",
      tags: ["Design System", "Atomic Design", "Design tokens", "Zeroheight", "Storybook", "Accessibilité"],
      context: [
        "Création du design system AXA France (Canopée), basé sur une approche Atomic Design et conforme aux standards d’accessibilité. Le travail s’est appuyé sur l’existant pour construire une fondation robuste, capable de répondre aux besoins des parcours Prospect et Client B2C.",
        "En équipe, nous avons conçu l’ensemble des composants en veillant à assurer une cohérence fonctionnelle entre les usages Prospect et Client : définition des variables et des états, création des design tokens, documentation complète des règles d’usage."
      ],
      mission: "Créer un design system unifié pour le B2C, le développer et le documenter entièrement en ligne. Préparer des composants et des pages prêts à l’emploi pour garantir rapidité, cohérence et qualité dans la conception des interfaces.",
      role: [
        "Gestion des demandes d’évolution, conception et création de composants avec les designers et les développeurs",
        "Création des variables et des différents états de composants",
        "Mise en place des fondations du Design System : design tokens (couleurs, espaces, typographies…)",
        "Documentation des règles d’usage sur Zeroheight, pour les parcours Prospect et Client",
        "Rédaction des spécifications et validation du développement sur Storybook",
        "Mise en place d’un workflow commun designers–développeurs et des notes de version",
        "Participation et animation d’ateliers de co-conception"
      ],
      metrics: [
        { v: "27", l: "équipes utilisent le design system", s: "adoption" },
        { v: "73", l: "composants disponibles", s: "bibliothèque" },
        { v: "790", l: "variables de composants", s: "fondations" },
        { v: "+13K", l: "implémentations Figma par mois", s: "usage" },
        { v: "÷3", l: "temps de production moyen", s: "efficacité" }
      ],
      gallery: [
        { src: "assets/img/book-03.jpg", cap: "Canopée — principes, gouvernance et documentation du design system" },
        { src: "assets/img/book-04.jpg", cap: "Résultats d’adoption et de production mesurés sur le design system" }
      ]
    },

    "axa-home": {
      slug: "axa-home",
      kicker: "Refonte produit · AXA France",
      title: "La home page qui parle aux Français",
      intro: "Refonte de la home page prospect d’AXA.fr : une nouvelle identité de marque, nourrie par la donnée utilisateur et compatible avec un socle technique vieillissant.",
      tags: ["UX Design", "UI Design", "Contentsquare", "Ateliers", "AEM", "Éco-conception"],
      context: [
        "Refonte de la home page prospect du site AXA.fr afin d’intégrer la nouvelle identité de la marque, se rapprocher de l’image des Français et exploiter les données utilisateurs accumulées avec le temps.",
        "La démarche a été guidée par l’analyse des données Contentsquare pour comprendre les raisons et enjeux de la refonte, les performances actuelles de la page et les pratiques des principaux acteurs du marché."
      ],
      mission: "Refondre l’identité d’AXA France afin de l’aligner avec les nouveaux codes de marque, tout en intégrant les habitudes et attentes des utilisateurs — sans refonte du socle AEM.",
      role: [
        "Analyse des données Contentsquare et benchmark concurrentiel",
        "Création des wireframes et des maquettes",
        "Mise en place et animation d’ateliers de co-conception",
        "Veille de l’existant et de la concurrence",
        "Déclinaison responsive et optimisation éco-conception"
      ],
      metrics: [
        { v: "×2", l: "sur la vitesse de chargement", s: "éco-conception" },
        { v: "+3%", l: "de taux de conversion", s: "performance" }
      ],
      gallery: [
        { src: "assets/img/book-05.jpg", cap: "Home page AXA.fr — nouvelle identité et hiérarchie de l’information" },
        { src: "assets/img/book-06.jpg", cap: "Objectifs, rôle et résultats de la refonte" },
        { src: "assets/img/book-07.jpg", cap: "De l’existant à la maquette cible, en passant par un MVP" }
      ]
    },

    remboursement: {
      slug: "remboursement",
      kicker: "Parcours · Espace client AXA",
      title: "Demander un remboursement sans se perdre",
      intro: "Un parcours santé complexe, découpé par cas métier et décliné sur le web et l’application, pour rendre lisible une démarche administrative.",
      tags: ["UX Design", "UI Design", "User flow", "Web", "iOS / Android", "Santé"],
      context: [
        "Création d’un parcours utilisateur permettant de demander un remboursement de soins, sur la base des différents besoins métier : données client, documents, bénéficiaires, dates et montants.",
        "Le flow a été construit en amont pour valider le besoin métier et la cohérence design avant conception, puis découpé par cas d’usage pour couvrir les situations réelles."
      ],
      mission: "Créer un parcours santé permettant de demander un remboursement de soins selon les critères métier, sur le web et l’application mobile.",
      role: [
        "Mise en place du flow utilisateur et découpage des besoins par cas",
        "Conception des maquettes web desktop et mobile",
        "Conception des écrans applicatifs iOS et Android",
        "Gestion des états : erreurs, aides à la saisie, mentions obligatoires",
        "Alignement avec les contraintes métier et les données client"
      ],
      metrics: [
        { v: "3", l: "supports conçus : web, iOS, Android", s: "déclinaisons" },
        { v: "1", l: "flow validé avant conception", s: "cadrage" },
      ],
      gallery: [
        { src: "assets/img/book-08.jpg", cap: "Demande de remboursement — contexte et objectifs du parcours" },
        { src: "assets/img/book-09.jpg", cap: "Flow utilisateur construit à partir du brief métier" },
        { src: "assets/img/book-10.jpg", cap: "Maquettes web desktop, web mobile et application" }
      ]
    },

    "card-radio": {
      slug: "card-radio",
      kicker: "Optimisation · Parcours auto",
      title: "Faire comprendre qu’une carte se choisit",
      intro: "Un composant de parcours auto bloquait le passage à l’étape suivante : les utilisateurs ne comprenaient pas que les cartes étaient interactives.",
      tags: ["UI Design", "UX Design", "Composant", "Contraste", "Accessibilité", "Conversion"],
      context: [
        "Problème de passage à l’écran suivant : les utilisateurs ne comprenaient pas que les éléments étaient interactifs. J’ai donc ajouté un atome radio et renforcé le contraste des éléments avec le fond pour indiquer clairement qu’il s’agissait d’un choix : immatriculation, ou marque et modèle.",
        "L’optimisation s’appuie sur les données utilisateurs pour augmenter le taux de passage et diminuer la frustration, sans alourdir le composant."
      ],
      mission: "Créer des maquettes optimisées sur les données utilisateurs afin d’augmenter le taux de passage à l’étape suivante et de diminuer la frustration.",
      role: [
        "Analyse des données de passage et des enregistrements de session",
        "Ajout d’un atome radio explicite dans la carte",
        "Renforcement du contraste avec le fond et des états de sélection",
        "Maquettes avant / après et validation avec les équipes",
        "Mesure de l’impact sur le parcours"
      ],
      metrics: [
        { v: "+2,1%", l: "de passage de l’étape 1 à 2", s: "parcours" },
        { v: "+1,1%", l: "de taux de conversion", s: "business" },
        { v: "1,7M", l: "visites par an sur le parcours", s: "volume" }
      ],
      gallery: [
        { src: "assets/img/book-11.jpg", cap: "Card radio — comparaison avant / après et résultats de l’optimisation" }
      ]
    },

    "header-mobile": {
      slug: "header-mobile",
      kicker: "Accessibilité · AXA.fr mobile",
      title: "Rendre le header lisible pour tous",
      intro: "Des icônes pas toujours parlantes et des actions difficiles à atteindre : le header mobile a été repensé pour rendre chaque action explicite.",
      tags: ["Accessibilité", "UI Design", "UX Design", "Mobile", "Espace client"],
      context: [
        "Problème d’accessibilité sur certaines actions du header en mobile : les icônes ne sont pas toujours parlantes et nécessitent un accompagnement textuel.",
        "L’ajout d’un texte accompagnant les actions rend le header plus accessible à tous et simplifie l’accès à l’espace client, sans surcharger une zone déjà dense."
      ],
      mission: "Créer des maquettes et ajouter un texte accompagnant les actions du header mobile, les rendant plus accessibles et permettant un accès simplifié à l’espace client.",
      role: [
        "Audit des actions et de leur compréhension",
        "Conception de variantes de header mobile",
        "Ajout de libellés textuels et hiérarchisation des actions",
        "Vérification des contrastes et des tailles de cible",
        "Mesure de l’impact sur l’atteinte de l’espace client"
      ],
      metrics: [
        { v: "+2,8%", l: "d’atteinte de l’espace client", s: "accès" },
        { v: "−2%", l: "de rebond sur la home page", s: "engagement" },
        { v: "23M", l: "visites par an sur la page", s: "volume" }
      ],
      gallery: [
        { src: "assets/img/book-12.jpg", cap: "Header mobile — avant / après et impact sur l’accès à l’espace client" }
      ]
    },

    "ui-kit": {
      slug: "ui-kit",
      kicker: "Application · Mon AXA",
      title: "Un UI Kit pour l’app qui grandit",
      intro: "Reprise du UI Kit de l’application Mon AXA : remettre à plat les composants design et dev, comprendre les contraintes iOS et Android, et outiller la collaboration.",
      tags: ["UI Kit", "Design System", "iOS", "Android", "Lead UI", "Rituels"],
      context: [
        "Fort du design system Canopée, j’ai récupéré la gestion de l’UI Kit de l’application Mon AXA. Un enjeu majeur chez AXA : l’application porte une grande partie de la digitalisation des services et connaît une forte croissance du nombre d’utilisateurs.",
        "L’objectif était de remettre à plat l’ensemble des composants design et dev, d’analyser et d’appréhender les différents OS, puis d’améliorer la communication et la gestion de l’UI Kit."
      ],
      mission: "Remettre à plat l’ensemble des composants design & dev, analyser et appréhender les différents OS, améliorer la communication et la gestion de l’UI Kit.",
      role: [
        "Lead UI sur le kit applicatif",
        "Mise en place de points récurrents avec ordre du jour et objectifs",
        "Analyse des spécificités iOS et Android",
        "Alignement des composants design et développement",
        "Suivi de la dette et des demandes d’évolution"
      ],
      metrics: [
        { v: "2", l: "OS alignés : iOS et Android", s: "plateformes" },
        { v: "1", l: "UI Kit de référence pour Mon AXA", s: "gouvernance" },
        { v: "1", l: "rituel de suivi design–dev", s: "gouvernance" }
      ],
      gallery: [
        { src: "assets/img/book-13.jpg", cap: "UI Kit Mon AXA — composants applicatifs, claviers et états" }
      ]
    }
  };

  const caseEl = $("#case");
  const casePanel = $(".case__panel", caseEl);
  const caseScroll = $("#caseScroll");
  const caseTitle = $("#caseTitle");
  const caseSlug = $("#caseSlug");
  const caseKicker = $("#caseKicker");
  const caseIntro = $("#caseIntro");
  const caseTags = $("#caseTags");
  const caseContent = $("#caseContent");
  const caseClose = $(".case__close", caseEl);
  const order = Object.keys(CASES);
  let activeCase = null;
  let lastFocus = null;

  const renderCase = (key) => {
    const data = CASES[key];
    if (!data) return;
    caseSlug.textContent = data.slug;
    caseTitle.textContent = data.title;
    caseKicker.textContent = data.kicker;
    caseIntro.textContent = data.intro;
    caseTags.innerHTML = data.tags.map((t) => `<li>${t}</li>`).join("");

    const metrics = data.metrics.map((m) => `
      <div class="case-metric">
        <strong>${m.v}</strong>
        <span>${m.l}</span>
        <small>${m.s}</small>
      </div>`).join("");

    const gallery = data.gallery.map((g) => `
      <figure>
        <img src="${g.src}" alt="${g.cap}" loading="lazy" />
        <figcaption>${g.cap}</figcaption>
      </figure>`).join("");

    caseContent.innerHTML = `
      <div class="case-block">
        <h3>Contexte</h3>
        <div class="case-block__body">${data.context.map((p) => `<p>${p}</p>`).join("")}</div>
      </div>
      <div class="case-block">
        <h3>Objectif</h3>
        <div class="case-block__body"><p>${data.mission}</p></div>
      </div>
      <div class="case-block">
        <h3>Rôle</h3>
        <div class="case-block__body">
          <ul class="case-list">${data.role.map((r) => `<li>${r}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="case-block">
        <h3>Résultats</h3>
        <div class="case-block__body"><div class="case-metrics${data.metrics.length === 2 ? " case-metrics--two" : ""}">${metrics}</div></div>
      </div>
      <div class="case-block">
        <h3>Extraits du book</h3>
        <div class="case-block__body"><div class="case-gallery">${gallery}</div></div>
      </div>`;
  };

  const openCase = (key, trigger) => {
    if (!CASES[key]) return;
    activeCase = key;
    lastFocus = trigger || document.activeElement;
    renderCase(key);
    caseScroll.scrollTop = 0;
    caseEl.hidden = false;
    document.body.classList.add("case-open");
    if (preview) preview.classList.remove("is-on");
    void caseEl.offsetWidth;
    caseEl.classList.add("is-open");
    caseClose.focus({ preventScroll: true });
  };

  const closeCase = () => {
    if (!activeCase) return;
    caseEl.classList.remove("is-open");
    document.body.classList.remove("case-open");
    const target = lastFocus;
    setTimeout(() => {
      caseEl.hidden = true;
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    }, prefersReduced ? 0 : 380);
    activeCase = null;
  };

  $$(".work-row").forEach((row) => {
    row.addEventListener("click", () => openCase(row.dataset.case, row));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        openCase(row.dataset.case, row);
      }
    });
  });

  const stepCase = (dir) => {
    if (!activeCase) return;
    const i = order.indexOf(activeCase);
    const next = order[(i + dir + order.length) % order.length];
    openCase(next, lastFocus);
  };
  $("#casePrev").addEventListener("click", () => stepCase(-1));
  $("#caseNext").addEventListener("click", () => stepCase(1));
  $("#caseNextBtn").addEventListener("click", () => stepCase(1));

  $$("[data-close]", caseEl).forEach((el) => el.addEventListener("click", closeCase));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeCase) closeCase();
      closeMenu();
    }
    if (activeCase && e.key === "Tab") {
      const focusables = $$("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])", casePanel)
        .filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn");
  const mobileNav = $("#mobileNav");
  const closeMenu = () => {
    if (!mobileNav || !mobileNav.classList.contains("is-open")) return;
    mobileNav.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    mobileNav.setAttribute("inert", "");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = !mobileNav.classList.contains("is-open");
      mobileNav.classList.toggle("is-open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
      if (open) mobileNav.removeAttribute("inert");
      else mobileNav.setAttribute("inert", "");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("a", mobileNav).forEach((a) => a.addEventListener("click", closeMenu));
  }

  /* ---------- AI console demo ---------- */
  const output = $("#consoleOutput");
  const prompts = $$(".prompt");
  const status = $(".console__status");
  const SCRIPTS = {
    button: [
      { t: '$ brief "Documenter un bouton primaire"', c: "h" },
      { t: "> analyse du rôle et des usages", c: "c" },
      { t: "  rôle      action principale d’un écran", c: "" },
      { t: "  variantes primary · secondary · ghost", c: "" },
      { t: "  états     default · hover · focus · pressed · disabled · loading", c: "" },
      { t: "  tokens    action/600 · radius/2 · space/16 · label/14", c: "" },
      { t: "  a11y      contraste 7,4:1 · cible 44 px · focus visible 2 px", c: "k" },
      { t: "  doc       Zeroheight → « Button / Primary »", c: "" },
      { t: "✓ fiche prête en 6 étapes", c: "k" }
    ],
    contrast: [
      { t: '$ brief "Auditer un texte secondaire"', c: "h" },
      { t: "> calcul sur #5A574F / #F1EFE9", c: "c" },
      { t: "  ratio     6,3:1   ✓ AA texte courant", c: "k" },
      { t: "  seuil     4,5:1 minimum", c: "" },
      { t: "> même texte sur #E8E5DC", c: "c" },
      { t: "  ratio     5,7:1   ✓ AA", c: "k" },
      { t: "  alerte    ne pas descendre sous #7C786E", c: "" },
      { t: "✓ conforme — aucune correction requise", c: "k" }
    ],
    card: [
      { t: '$ brief "Structurer une carte de choix"', c: "h" },
      { t: "> décomposition Atomic Design", c: "c" },
      { t: "  atome     radio · libellé · description", c: "" },
      { t: "  molécule  card-radio (2 états)", c: "" },
      { t: "  règle     1 choix par groupe · clic sur toute la carte", c: "" },
      { t: "  a11y      role=radiogroup · navigation clavier · annonce", c: "k" },
      { t: "  test      « la carte est-elle perçue comme interactive ? »", c: "" },
      { t: "✓ composant documenté + test planifié", c: "k" }
    ]
  };
  let runId = 0;
  const runScript = (name) => {
    const script = SCRIPTS[name];
    if (!script || !output) return;
    runId += 1;
    const myRun = runId;
    output.innerHTML = "";
    status.classList.add("is-run");
    $(".console__status").lastChild.textContent = "running";
    prompts.forEach((p) => p.classList.toggle("is-active", p.dataset.prompt === name));

    const schedule = (i) => {
      if (myRun !== runId) return;
      if (i >= script.length) {
        status.classList.remove("is-run");
        $(".console__status").lastChild.textContent = "done";
        return;
      }
      const line = document.createElement("span");
      line.className = "ln";
      const span = document.createElement("span");
      if (script[i].c) span.className = script[i].c;
      span.textContent = script[i].t;
      line.appendChild(span);
      output.appendChild(line);
      const delay = prefersReduced ? 0 : (i === 0 ? 120 : 150 + Math.random() * 130);
      setTimeout(() => schedule(i + 1), delay);
    };
    schedule(0);
  };
  prompts.forEach((p) => p.addEventListener("click", () => runScript(p.dataset.prompt)));

  /* Auto-run the demo once when it enters the viewport */
  if ("IntersectionObserver" in window && output) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          runScript("button");
          seen.disconnect();
        }
      });
    }, { threshold: 0.4 });
    seen.observe(output);
  }

  /* ---------- Console status label ---------- */
  // (status text is updated in runScript)

  /* ---------- Anchor offset for fixed header ---------- */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - (id === "#top" ? 0 : 60);
      window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" });
      // keep URL shareable without triggering a jump
      history.replaceState(null, "", id);
      closeMenu();
    });
  });

  /* ---------- Resize cleanup ---------- */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });
})();
