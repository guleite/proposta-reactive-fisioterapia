/* Reactive Fisioterapia · proposta */
(() => {
  const WA_NUMBER = "556130321884";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => matchMedia("(max-width: 768px)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  /* ---------------- DATA ---------------- */
  const SPECS = [
    ["Fisioterapia Ortopédica", "Tratamento de lesões em músculos, ossos, tendões e articulações.", "orto", "1588776814546-1ffcf47267a5"],
    ["Fisioterapia Esportiva", "Reabilitação e prevenção de lesões para atletas e praticantes de esportes.", "orto", "1552674605-db6ffd4facb5"],
    ["Fisioterapia Pré e Pós-Operatória", "Preparo para a cirurgia e recuperação guiada depois dela.", "orto", "1551190822-a9333d879b1f"],
    ["Fisioterapia Preventiva", "Programas para manter o corpo forte e evitar novas lesões.", "orto", "1506126613408-eca07ce68773"],
    ["Fisioterapia para Gestante", "Conforto, postura e preparo do corpo durante a gestação.", "mulher", "1493894473891-10fc1e5dbd22"],
    ["Fisioterapia Pós-Parto", "Recuperação do assoalho pélvico, abdômen e postura após o parto.", "mulher", "1555252333-9f8e92e65df9"],
    ["Fisioterapia Pélvica", "Cuidado do assoalho pélvico para dor, incontinência e função.", "mulher", "1518611012118-696072aa579a"],
    ["Fisioterapia Urogenital", "Tratamento de disfunções urinárias e sexuais com técnicas específicas.", "mulher", "1579684385127-1ef15d508118"],
    ["Fisioterapia Dermato Funcional", "Tratamento estético e funcional da pele com recursos fisioterapêuticos.", "mulher", "1570172619644-dfd03ed5d881"],
    ["Fisioterapia Neurológica", "Reabilitação de condições neurológicas para recuperar autonomia.", "neuro", "1559757175-5700dde675bc"],
    ["Fisioterapia Geriátrica", "Força, equilíbrio e mobilidade para envelhecer com independência.", "neuro", "1576091160399-112ba8d25d1d"],
    ["Fisioterapia Domiciliar", "Atendimento especializado no conforto e segurança da sua casa.", "neuro", "1576091160550-2173dba999ef"],
    ["Fisioterapia Aquática", "Reabilitação na água com exercícios terapêuticos de baixo impacto.", "neuro", "1530549387789-4c1017266635"],
    ["Pilates", "Exercícios supervisionados por fisioterapeutas para força e flexibilidade.", "manual", "1518611012118-696072aa579a"],
    ["RPG", "Reeducação Postural Global para corrigir desvios e alinhar o corpo.", "manual", "1545205597-3d9d02c29597"],
    ["Osteopatia", "Abordagem manual que busca restaurar o equilíbrio do corpo.", "manual", "1519823551278-64ac92734fb1"],
    ["Massoterapia", "Massagem terapêutica para aliviar tensões e dores.", "manual", "1600334129128-685c5582fd35"],
    ["Acupuntura", "Técnica milenar com agulhas para alívio da dor e equilíbrio.", "manual", "1512290923902-8a9f81dc236c"],
    ["Avaliação Biomecânica de Corrida", "Análise do movimento para otimizar a performance e prevenir lesões.", "lab", "1476480862126-209bfaa8edc8"],
    ["Avaliação de Dinamometria", "Medição precisa da força muscular para diagnóstico e acompanhamento.", "lab", "1534438327276-14e5300c3a48"],
    ["Baropodometria", "Avaliação da pressão plantar e da postura dos pés.", "lab", "1571019613454-1cb2f99b2d8b"],
    ["Banheira de Crioterapia", "Imersão em água fria para recuperação muscular e menos inflamação.", "lab", "1544161515-4ab6ce6db874"],
    ["Recovery", "Protocolos de recuperação muscular pós-treino e pós-lesão.", "lab", "1612872087720-bb876e2e67d1"],
  ];
  const CAT = { orto: "Ortopedia e esporte", mulher: "Saúde da mulher", neuro: "Neuro e longevidade", manual: "Terapias manuais", lab: "Avaliação e recovery" };

  const ZONES = {
    cabeca: { tag: "Cabeça e sistema nervoso", title: "Neurológico", region: "Cabeça e sistema nervoso",
      desc: "Sequelas de AVC, Parkinson, lesões de nervos, tontura e dores de cabeça tensionais pedem um plano que trabalhe controle motor, equilíbrio e independência.",
      list: ["Fisioterapia Neurológica", "Fisioterapia Geriátrica", "Osteopatia", "Acupuntura"], cta: "Agendar avaliação neurológica", objetivo: "Fisioterapia neurológica ou para idosos" },
    ombro: { tag: "Ombro", title: "Ombro", region: "Ombro",
      desc: "Tendinites, bursite, ombro congelado, luxações e o pós-cirúrgico do manguito rotador. Recuperamos amplitude primeiro, força depois.",
      list: ["Fisioterapia Ortopédica", "Fisioterapia Esportiva", "Pré e Pós-Operatória", "RPG"], cta: "Agendar avaliação de ombro", objetivo: "Tratar uma dor ou lesão" },
    coluna: { tag: "Coluna", title: "Coluna", region: "Coluna",
      desc: "Lombalgia, hérnia de disco, dor no pescoço e postura de quem passa o dia sentado. Combinamos terapia manual, correção postural e fortalecimento.",
      list: ["RPG", "Pilates", "Osteopatia", "Acupuntura"], cta: "Agendar avaliação de coluna", objetivo: "Tratar uma dor ou lesão" },
    pelve: { tag: "Quadril e pelve", title: "Quadril e pelve", region: "Quadril e pelve",
      desc: "Dor no quadril, incontinência urinária, dor pélvica e diástase. Um cuidado especializado, em ambiente reservado.",
      list: ["Fisioterapia Pélvica", "Fisioterapia Urogenital", "Fisioterapia Ortopédica", "Pilates"], cta: "Agendar avaliação de quadril e pelve", objetivo: "Saúde da mulher (gestação, pós-parto, pélvica)" },
    joelho: { tag: "Joelho", title: "Joelho", region: "Joelho",
      desc: "Ligamento cruzado, menisco, condromalácia e artrose. Do pós-operatório ao retorno ao esporte, com testes de força para liberar cada etapa.",
      list: ["Fisioterapia Ortopédica", "Fisioterapia Esportiva", "Pré e Pós-Operatória", "Dinamometria"], cta: "Agendar avaliação de joelho", objetivo: "Reabilitação pré ou pós-cirurgia" },
    pe: { tag: "Pé e tornozelo", title: "Pé e tornozelo", region: "Pé e tornozelo",
      desc: "Entorses, fascite plantar, esporão e dor ao correr. Medimos a pisada e a passada para tratar a causa.",
      list: ["Baropodometria", "Biomecânica de Corrida", "Fisioterapia Esportiva", "Fisioterapia Ortopédica"], cta: "Agendar avaliação de pé e tornozelo", objetivo: "Performance esportiva ou corrida" },
    recuperacao: { tag: "Momento de vida", title: "Recuperação muscular", region: "Corpo inteiro / recuperação",
      desc: "Para quem treina pesado ou está voltando de lesão: protocolos de recovery como os usados no esporte de alto rendimento.",
      list: ["Recovery", "Banheira de Crioterapia", "Massoterapia", "Fisioterapia Esportiva"], cta: "Agendar sessão de recovery", objetivo: "Performance esportiva ou corrida" },
    gestacao: { tag: "Momento de vida", title: "Gestação e pós-parto", region: "Quadril e pelve",
      desc: "Acompanhamento do corpo antes, durante e depois do parto: postura, dor lombar, assoalho pélvico e retorno seguro aos exercícios.",
      list: ["Fisioterapia para Gestante", "Fisioterapia Pós-Parto", "Fisioterapia Pélvica", "Pilates"], cta: "Agendar avaliação gestante ou pós-parto", objetivo: "Saúde da mulher (gestação, pós-parto, pélvica)" },
    longevidade: { tag: "Momento de vida", title: "60+ e mobilidade", region: "Corpo inteiro / recuperação",
      desc: "Força, equilíbrio e prevenção de quedas para manter a independência, na clínica, na piscina ou em casa.",
      list: ["Fisioterapia Geriátrica", "Fisioterapia Aquática", "Fisioterapia Domiciliar", "Pilates"], cta: "Agendar avaliação 60+", objetivo: "Fisioterapia neurológica ou para idosos" },
  };

  const UNITS = [
    { name: "Asa Norte", addr: "CLN 213, Edifício Florida Mall, Subsolo, Salas 2 a 8, Asa Norte", tel: "(61) 3032-1884", img: "img/unit-asa-norte.jpg", q: "Reactive Fisioterapia CLN 213 Asa Norte Brasília" },
    { name: "Mané Garrincha", addr: "Arena BRB Mané Garrincha, Camarote 274, Asa Norte", tel: "(61) 3032-1884", img: "img/unit-mane-garrincha.jpg", q: "Reactive Fisioterapia Arena BRB Mané Garrincha" },
    { name: "Sudoeste", addr: "SQSW 303, Sudoeste, Brasília", tel: "(61) 4042-8080", img: "img/unit-sudoeste.jpg", q: "Reactive Fisioterapia Sudoeste 303 Brasília" },
    { name: "Riacho Fundo I", addr: "QN 7, Área Especial 1, Centro Empresarial, Riacho Fundo I", tel: "(61) 3032-1884", img: "img/unit-riacho-fundo.jpg", q: "Reactive Fisioterapia Riacho Fundo I QN 7" },
    { name: "Taguatinga Sul", addr: "QSD 4, Edifício Via Liberté, Lote 04, Loja 04, Taguatinga Sul", tel: "(61) 3967-4859", img: "img/unit-taguatinga-sul.jpg", q: "Reactive Fisioterapia Taguatinga Sul QSD 4" },
    { name: "Taguatinga Norte", addr: "QNA 4, Taguatinga Norte, Brasília", tel: "(61) 3563-4652", img: "img/unit-taguatinga-norte.jpg", q: "Reactive Fisioterapia Taguatinga Norte QNA 4" },
  ];

  /* prefill do formulário vindo de qualquer seção */
  let prefill = {};

  /* ---------------- LOADER ---------------- */
  const loadNum = $("#loadNum");
  let n = 0;
  const loadTick = setInterval(() => {
    n = Math.min(180, n + Math.ceil(Math.random() * 14));
    loadNum.textContent = n;
    if (n >= 180) clearInterval(loadTick);
  }, 60);
  let loaded = false;
  const finishLoad = () => {
    if (loaded) return; loaded = true;
    clearInterval(loadTick); loadNum.textContent = 180;
    setTimeout(() => {
      const L = $(".loader");
      if (hasGSAP && !reduce) {
        gsap.to(L, { yPercent: -100, duration: .9, ease: "expo.inOut", onComplete: () => L.remove() });
      } else L.remove();
      document.body.classList.remove("is-loading");
      heroIn();
    }, 350);
  };
  if (document.readyState === "complete") setTimeout(finishLoad, 900);
  else window.addEventListener("load", () => setTimeout(finishLoad, 500));
  setTimeout(finishLoad, 4500);

  /* ---------------- SMOOTH SCROLL ---------------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); closeMenu();
    lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------------- NAV ---------------- */
  const nav = $("#nav");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-solid", y > 40);
    nav.classList.toggle("is-hidden", y > 600 && y > lastY && !menu.classList.contains("is-open"));
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".nav__burger"), menu = $("#mobileMenu");
  function closeMenu() { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); lenis && lenis.start(); }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });

  /* ---------------- HERO ---------------- */
  // ticks do goniômetro
  const ticks = $("#gonioTicks");
  for (let i = 0; i < 72; i++) {
    const a = (i * 5) * Math.PI / 180, major = i % 6 === 0;
    const r1 = 190, r2 = major ? 174 : 182;
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", 200 + r1 * Math.sin(a)); l.setAttribute("y1", 200 - r1 * Math.cos(a));
    l.setAttribute("x2", 200 + r2 * Math.sin(a)); l.setAttribute("y2", 200 - r2 * Math.cos(a));
    if (major) l.classList.add("major");
    ticks.appendChild(l);
  }
  const arm = $("#gonioArm"), degNum = $("#degNum");
  const setDeg = d => { arm.style.transform = `rotate(${d}deg)`; degNum.textContent = Math.round(d); };

  function heroIn() {
    if (!hasGSAP || reduce) { setDeg(180); countUp(); return; }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__title .word", { yPercent: 110, duration: 1.2, stagger: .08 })
      .from(".hero__kicker, .hero__lead, .hero__actions", { y: 24, opacity: 0, duration: .9, stagger: .08 }, "-=.9")
      .from(".hero__photo", { scale: .6, opacity: 0, duration: 1.4 }, "-=1.2")
      .from(".gonio", { rotate: -40, opacity: 0, duration: 1.4, transformOrigin: "50% 50%" }, "<")
      .from(".hero__degree", { y: 30, opacity: 0, duration: .8 }, "-=.8");
    const o = { d: 0 };
    tl.to(o, { d: 180, duration: 2.2, ease: "power3.inOut", onUpdate: () => setDeg(o.d) }, "-=1.4");
    tl.add(countUp, "-=1.6");
    // scroll: braço do goniômetro "devolve" o movimento
    gsap.to(".hero__photo img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  function countUp() {
    $$("[data-count]").forEach(el => {
      const end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      if (!hasGSAP || reduce) { el.textContent = pre + end + suf; return; }
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", onUpdate: () => el.textContent = pre + Math.round(o.v) + suf });
    });
  }

  /* ---------------- MANIFESTO (preenchimento palavra a palavra) ---------------- */
  const fill = $("[data-fill]");
  fill.innerHTML = fill.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
  const words = $$(".w", fill);
  if (hasGSAP && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: fill, start: "top 80%", end: "bottom 45%", scrub: true,
      onUpdate: s => { const k = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle("on", i < k)); }
    });
  } else words.forEach(w => w.classList.add("on"));

  /* ---------------- BODY MAP ---------------- */
  const panel = $(".bodymap__panel");
  function setZone(key, scroll) {
    const z = ZONES[key]; if (!z) return;
    $$(".hs, .bodymap__chips .chip").forEach(h => h.classList.toggle("is-active", h.dataset.zone === key));
    $("#zoneTag").textContent = z.tag;
    $("#zoneTitle").textContent = z.title;
    $("#zoneDesc").textContent = z.desc;
    $("#zoneList").innerHTML = z.list.map(i => `<li>${i}</li>`).join("");
    const cta = $("#zoneCta");
    cta.textContent = z.cta;
    cta.dataset.regiao = z.region; cta.dataset.objetivo = z.objetivo;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    if (scroll && isMobile()) lenis ? lenis.scrollTo(panel, { offset: -80 }) : panel.scrollIntoView({ behavior: "smooth" });
  }
  $$(".hs, .bodymap__chips .chip").forEach(h => {
    h.addEventListener("click", () => setZone(h.dataset.zone, true));
    h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setZone(h.dataset.zone, true); } });
  });
  setZone("coluna");

  /* ---------------- ESPECIALIDADES ---------------- */
  const list = $("#specList");
  list.innerHTML = SPECS.map((s, i) => `
    <li class="spec" data-cat="${s[2]}" data-img="${U(s[3], 700)}">
      <img class="spec__thumb" src="${U(s[3], 700)}" alt="" loading="lazy">
      <span class="spec__n">${String(i + 1).padStart(2, "0")}</span>
      <h3 class="spec__name">${s[0]}</h3>
      <p class="spec__desc">${s[1]}</p>
      <span class="spec__cat">${CAT[s[2]]}</span>
    </li>`).join("");

  // no celular a lista começa recolhida
  const specsSec = $(".specs");
  specsSec.classList.add("specs--collapsed");
  const more = document.createElement("div");
  more.className = "specs__more";
  more.innerHTML = '<button class="btn btn--line btn--lg" type="button">Ver as 23 especialidades</button>';
  list.after(more);
  const expandSpecs = () => { specsSec.classList.remove("specs--collapsed"); more.hidden = true; hasGSAP && ScrollTrigger.refresh(); };
  more.querySelector("button").addEventListener("click", expandSpecs);

  $$(".filter").forEach(f => f.addEventListener("click", () => {
    if (f.dataset.cat !== "all") expandSpecs();
    $$(".filter").forEach(x => { x.classList.toggle("is-active", x === f); x.setAttribute("aria-selected", x === f); });
    const c = f.dataset.cat;
    const items = $$(".spec");
    items.forEach(it => it.classList.toggle("is-hidden", c !== "all" && it.dataset.cat !== c));
    if (hasGSAP && !reduce) gsap.from(items.filter(i => !i.classList.contains("is-hidden")), { opacity: 0, x: -24, duration: .5, stagger: .04, ease: "power3.out" });
    hasGSAP && ScrollTrigger.refresh();
  }));

  // imagem flutuante que segue o cursor
  const flt = $(".specs__float"), fImg = $("#floatImg");
  if (matchMedia("(hover:hover)").matches) {
    let fx = 0, fy = 0, cx = 0, cy = 0;
    list.addEventListener("mousemove", e => { fx = e.clientX + 170; fy = e.clientY; });
    $$(".spec").forEach(s => {
      s.addEventListener("mouseenter", () => { fImg.src = s.dataset.img; flt.classList.add("on"); });
      s.addEventListener("mouseleave", () => flt.classList.remove("on"));
    });
    (function loop() { cx += (fx - cx) * .14; cy += (fy - cy) * .14; flt.style.left = cx + "px"; flt.style.top = cy + "px"; requestAnimationFrame(loop); })();
  }

  /* ---------------- LAB ---------------- */
  // gráfico de corrida vivo
  const runLine = $("#runLine"), runDot = $("#runDot");
  let phase = 0;
  const cad = $('[data-live="cad"]'), gct = $('[data-live="gct"]');
  function drawRun() {
    let d = "";
    for (let x = 0; x <= 400; x += 4) {
      const y = 70 - Math.sin((x / 400) * Math.PI * 6 + phase) * 32 * (0.85 + 0.15 * Math.sin(x / 37 + phase * .5));
      d += (x ? "L" : "M") + x + " " + y.toFixed(1);
    }
    runLine.setAttribute("d", d);
    const yDot = 70 - Math.sin(Math.PI * 6 * .75 + phase) * 32;
    runDot.setAttribute("cx", 300); runDot.setAttribute("cy", yDot.toFixed(1));
    phase += .045;
    if (!reduce) requestAnimationFrame(drawRun);
  }
  drawRun();
  if (!reduce) setInterval(() => {
    cad.textContent = 168 + Math.round(Math.random() * 8);
    gct.textContent = 232 + Math.round(Math.random() * 12);
  }, 1400);

  // barras + crio quando visíveis
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("lab__card--cryo")) runCryo();
    io.unobserve(e.target);
  }), { threshold: .35 });
  $$(".lab__card").forEach(c => io.observe(c));
  function runCryo() {
    const num = $("#cryoNum"), f = $("#cryoFill"), C = 528;
    let t = 36;
    const step = () => {
      t -= .4; if (t < 10) t = 10;
      num.textContent = Math.round(t);
      f.style.strokeDashoffset = C - C * ((36 - t) / 26) * .92;
      if (t > 10 && !reduce) requestAnimationFrame(step);
      else { num.textContent = 10; f.style.strokeDashoffset = C - C * .92; }
    };
    step();
  }

  /* ---------------- JORNADA ---------------- */
  const steps = $$(".journey__steps li");
  const runner = $(".journey__runner");
  if (hasGSAP && !reduce) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 769px)", () => {
      const track = $(".journey__steps");
      const dist = () => track.scrollWidth - window.innerWidth + 40;
      const tw = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: ".journey", start: "top top", end: () => "+=" + dist(), scrub: 1, pin: ".journey__pin", invalidateOnRefresh: true,
          onUpdate: s => {
            runner.style.left = `calc(var(--pad) + ${s.progress * (window.innerWidth - 120)}px)`;
            const k = Math.floor(s.progress * steps.length + .35);
            steps.forEach((li, i) => li.classList.toggle("on", i < Math.max(1, k)));
          }
        }
      });
      return () => tw.kill();
    });
    mm.add("(max-width: 768px)", () => {
      const st = ScrollTrigger.create({
        trigger: ".journey__track", start: "top 60%", end: "bottom 60%",
        onUpdate: s => {
          runner.style.top = (s.progress * 100) + "%";
          steps.forEach((li, i) => li.classList.toggle("on", s.progress >= i / steps.length));
        }
      });
      return () => { st.kill(); runner.style.top = "0"; };
    });
  } else steps.forEach(li => li.classList.add("on"));

  /* ---------------- UNIDADES ---------------- */
  const tabs = $("#unitTabs");
  tabs.innerHTML = UNITS.map((u, i) => `<li><button data-unit="${i}">${u.name}</button></li>`).join("");
  let uIdx = 0;
  function setUnit(i) {
    uIdx = i; const u = UNITS[i];
    $$("[data-unit]").forEach(b => b.classList.toggle("is-active", +b.dataset.unit === i));
    const img = $("#unitImg");
    img.style.opacity = 0;
    setTimeout(() => { img.src = u.img; img.alt = "Unidade " + u.name; img.onload = () => img.style.opacity = 1; }, 220);
    $("#unitName").textContent = u.name;
    $("#unitAddr").textContent = u.addr;
    const tel = $("#unitTel"); tel.textContent = u.tel; tel.href = "tel:+55" + u.tel.replace(/\D/g, "");
    $("#unitRoute").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(u.q);
    $("#unitCta").dataset.unidade = u.name;
    if (hasGSAP && !reduce) gsap.from(".unitcard__body > *", { y: 14, opacity: 0, duration: .5, stagger: .05, ease: "power3.out" });
  }
  $$("[data-unit]").forEach(b => b.addEventListener("click", () => setUnit(+b.dataset.unit)));
  setUnit(0);

  /* ---------------- DEPOIMENTOS (deck) ---------------- */
  const cards = $$(".deck__card");
  let top = 0;
  function layoutDeck() {
    cards.forEach((c, i) => {
      const p = (i - top + cards.length) % cards.length;
      c.style.zIndex = cards.length - p;
      const o = isMobile() ? 7 : 18;
      c.style.transform = `translate(${p * o}px, ${p * o}px) rotate(${p * (isMobile() ? 1.2 : 2.2)}deg) scale(${1 - p * .04})`;
      c.style.opacity = p > 2 ? 0 : 1;
      c.style.filter = p ? "brightness(.88)" : "none";
      c.setAttribute("aria-hidden", p !== 0);
    });
  }
  const nextCard = d => { top = (top + d + cards.length) % cards.length; layoutDeck(); };
  $("#vNext").addEventListener("click", () => nextCard(1));
  $("#vPrev").addEventListener("click", () => nextCard(-1));
  let sx = null;
  $("#deck").addEventListener("pointerdown", e => sx = e.clientX);
  $("#deck").addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) nextCard(e.clientX < sx ? 1 : -1); sx = null; });
  layoutDeck();
  let auto = setInterval(() => nextCard(1), 6000);
  $("#deck").addEventListener("mouseenter", () => clearInterval(auto));

  /* ---------------- FINAL (ponto cresce) ---------------- */
  if (hasGSAP && !reduce) {
    gsap.fromTo(".final__dot", { "--s": .15 }, { "--s": 1.1, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom bottom", scrub: true } });
    gsap.utils.toArray(".h2").forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 85%" } }));
  }

  /* =================================================
     MODAL + FORMULÁRIO DE QUALIFICAÇÃO
     ================================================= */
  const modal = $("#modal"), form = $("#leadForm"), done = $("#done"), mform = $("#mform");
  const fsteps = $$(".fstep"), TOTAL = fsteps.length;
  let cur = 1, lastFocus = null, waUrl = "";

  function openModal(src) {
    prefill = {};
    if (src && src.dataset) {
      ["regiao", "objetivo", "unidade"].forEach(k => { if (src.dataset[k]) prefill[k] = src.dataset[k]; });
    }
    applyPrefill();
    lastFocus = document.activeElement;
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    lenis && lenis.stop(); document.body.style.overflow = "hidden";
    closeMenu();
    setTimeout(() => { const f = $(".fstep.is-active input, .fstep.is-active select", modal) || $(".modal__close"); f && f.focus({ preventScroll: true }); }, 350);
  }
  function closeModal() {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    lenis && lenis.start(); document.body.style.overflow = "";
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $$("[data-open-form]").forEach(b => b.addEventListener("click", () => openModal(b)));
  $$("[data-close]", modal).forEach(b => b.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") { // trap
      const f = $$("button, input, select, a[href]", modal).filter(x => x.offsetParent !== null && !x.disabled);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function applyPrefill() {
    if (!done.hidden) return;
    if (prefill.objetivo) { const r = $(`input[name="objetivo"][value="${prefill.objetivo}"]`); if (r) r.checked = true; }
    if (prefill.regiao) { const r = $(`input[name="regiao"][value="${prefill.regiao}"]`); if (r) r.checked = true; }
    if (prefill.unidade) $("#fUnidade").value = prefill.unidade;
  }

  function showStep(n, dir = 1) {
    cur = n;
    fsteps.forEach(s => { const on = +s.dataset.step === n; s.classList.toggle("is-active", on); s.classList.toggle("back", on && dir < 0); });
    $("#stepLabel").textContent = `Pergunta ${n} de ${TOTAL}`;
    const p = (n / TOTAL) * 100;
    $("#progBar").style.width = p + "%"; $("#progDot").style.left = p + "%";
    $("#fBack").classList.toggle("show", n > 1);
    $("#fNext").textContent = n === TOTAL ? "Enviar e abrir o WhatsApp" : "Continuar";
    $$(".ferr").forEach(e => e.classList.remove("show"));
  }

  // auto-avançar nas perguntas de escolha única
  $$('input[name="objetivo"], input[name="regiao"]').forEach(r => r.addEventListener("change", () => setTimeout(() => { if (validate(cur)) showStep(cur + 1); }, 280)));

  const convField = $("#convField");
  $$('input[name="pagamento"]').forEach(r => r.addEventListener("change", () => convField.classList.toggle("show", r.value === "Convênio" && r.checked)));

  // máscara de telefone
  const tel = $('input[name="telefone"]');
  tel.addEventListener("input", () => {
    let v = tel.value.replace(/\D/g, "").slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, v.length - 4)}-${v.slice(-4)}`;
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    else if (v.length) v = `(${v}`;
    tel.value = v;
  });

  const val = name => { const el = form.elements[name]; return el ? (el.value || "").trim() : ""; };
  function validate(n) {
    let ok = true;
    if (n === 1) ok = !!val("objetivo");
    if (n === 2) ok = !!val("regiao");
    if (n === 3) ok = !!val("unidade") && !!val("pagamento");
    if (n === 4) ok = val("nome").length >= 3 && val("telefone").replace(/\D/g, "").length >= 10 && !!val("periodo");
    $(`.ferr[data-err="${n}"]`).classList.toggle("show", !ok);
    return ok;
  }

  $("#fNext").addEventListener("click", () => {
    if (!validate(cur)) return;
    if (cur < TOTAL) showStep(cur + 1); else submit();
  });
  $("#fBack").addEventListener("click", () => cur > 1 && showStep(cur - 1, -1));
  form.addEventListener("submit", e => { e.preventDefault(); $("#fNext").click(); });

  function submit() {
    const conv = val("pagamento") === "Convênio" ? `Convênio${val("convenio") ? ": " + val("convenio") : ""}` : "Particular";
    const msg =
`Olá, Reactive! Vim pelo site e gostaria de agendar uma avaliação.

*Nome:* ${val("nome")}
*WhatsApp:* ${val("telefone")}
*Objetivo:* ${val("objetivo")}
*Região:* ${val("regiao")}
*Unidade:* ${val("unidade")}
*Atendimento:* ${conv}
*Melhor período:* ${val("periodo")}`;
    waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    $("#waAgain").href = waUrl;
    $("#doneName").textContent = val("nome").split(" ")[0];
    mform.hidden = true; done.hidden = false;
    done.classList.remove("play"); void done.offsetWidth; done.classList.add("play");
    window.open(waUrl, "_blank", "noopener");
  }

  $("#redo").addEventListener("click", () => {
    form.reset(); convField.classList.remove("show");
    done.hidden = true; done.classList.remove("play"); mform.hidden = false;
    showStep(1, -1);
    setTimeout(() => { const f = $('.fstep.is-active input'); f && f.focus(); }, 100);
  });

  window.addEventListener("load", () => hasGSAP && ScrollTrigger.refresh());
})();
