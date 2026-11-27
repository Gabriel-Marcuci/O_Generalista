(function () {
  var LP = window.LP || {};
  var qs = new URLSearchParams(location.search);
  var $ = function (id) { return document.getElementById(id); };
  var guarda = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* Origem do clique: guardada na sessão para acompanhar o lead até o WhatsApp */
  var origem = {};
  try { origem = JSON.parse(guarda.get("lp_origem") || "{}"); } catch (e) {}
  ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "h", "cta"].forEach(function (k) {
    if (qs.get(k)) origem[k] = qs.get(k).slice(0, 200);
  });
  guarda.set("lp_origem", JSON.stringify(origem));

  /* Título e mensagem conforme o grupo de anúncio (?h=contorno). Só valores da lista do config. */
  var tema = (LP.titulos && LP.titulos[origem.h]) ? origem.h : "padrao";
  if (tema !== "padrao") {
    $("t1").textContent = LP.titulos[tema][0];
    $("t2").textContent = LP.titulos[tema][1];
  }
  var modo = ["direto", "microform"].indexOf(origem.cta) > -1 ? origem.cta : (LP.modoCta || "microform");

  function linkWa(t, msg) {
    msg = msg || (LP.mensagens && (LP.mensagens[t] || LP.mensagens.padrao)) || "";
    return "https://wa.me/" + LP.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* Para o Google vai só o nome do evento e o lugar do clique: nada de nome, telefone ou
     procedimento de interesse. O registro completo vai para a planilha (LEAD_WEBHOOK_URL). */
  function registrar(evento, local, privado) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: evento, local: local, modo_cta: modo });
    try {
      var corpo = JSON.stringify(Object.assign({ event: evento, local: local, tema: tema, modo_cta: modo, pagina: location.pathname, consent: window.LP_CONSENT || "" }, origem, privado));
      if (navigator.sendBeacon) navigator.sendBeacon("/api/lead", new Blob([corpo], { type: "application/json" }));
    } catch (e) {}
  }

  /* Botões de agendar: micro-formulário ou WhatsApp direto, conforme o modo */
  var modal = $("modal"), temaPendente = tema;
  var temModal = modal && typeof modal.showModal === "function";
  document.querySelectorAll(".js-wa").forEach(function (a) {
    var t = a.dataset.tema || tema, direto = modo === "direto" || a.hasAttribute("data-direto") || !temModal;
    a.href = linkWa(t);
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function (ev) {
      if (direto) return registrar("whatsapp_click", a.dataset.local || "");
      ev.preventDefault();
      temaPendente = t;
      registrar("cta_click", a.dataset.local || "");
      modal.showModal();
    });
  });
  if (modal) {
    $("m-fechar").addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.close(); });
  }

  /* Formulários (modal e fechamento): validam, registram e seguem para o WhatsApp */
  document.querySelectorAll(".js-form").forEach(function (form) {
    var nomeEl = form.elements.nome, fone = form.elements.fone, erro = form.querySelector(".erro");
    fone.addEventListener("input", function () {
      var d = fone.value.replace(/\D/g, "").slice(0, 11), o = d;
      if (d.length > 2) o = "(" + d.slice(0, 2) + ") " + d.slice(2);
      if (d.length > 7) o = "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
      fone.value = o;
    });
    function falha(txt, campo) { erro.textContent = txt; erro.hidden = false; campo.focus(); }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nome = nomeEl.value.trim(), d = fone.value.replace(/\D/g, "");
      if (nome.length < 2) return falha("Escreva seu nome para a equipe saber como chamar você.", nomeEl);
      if (d.length < 10) return falha("Confira o WhatsApp: precisa do DDD e do número completo.", fone);
      erro.hidden = true;
      var noModal = form.dataset.local === "modal", t = noModal ? temaPendente : tema;
      registrar("lead_form_submit", form.dataset.local, { nome: nome, fone: d, tema_cta: t });
      var base = (LP.mensagens && (LP.mensagens[t] || LP.mensagens.padrao)) || "";
      var url = linkWa(t, base.replace(/^Olá!/, "Olá! Meu nome é " + nome + "."));
      var fim = document.createElement("div");
      fim.className = form.className;
      fim.innerHTML = '<h3></h3><p class="micro">Abrimos o WhatsApp com a mensagem pronta: é só enviar. Se a conversa não abriu, toque no botão abaixo. A equipe também vai chamar você no número informado.</p><a class="btn" target="_blank" rel="noopener">Abrir o WhatsApp</a>';
      fim.querySelector("h3").textContent = "Recebido, " + nome + ".";
      fim.querySelector("a").href = url;
      if (!noModal) fim.querySelector("a").classList.add("btn--claro");
      form.replaceWith(fim);
      window.open(url, "_blank", "noopener");
    });
  });

  /* Barra fixa no celular: aparece quando o botão do hero sai da tela */
  var fixo = $("fixo");
  if (fixo && "IntersectionObserver" in window) {
    var visiveis = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target); });
      fixo.hidden = visiveis.size > 0;
    });
    io.observe(document.querySelector(".hero__cta .btn")); io.observe($("agendar"));
  }

  /* Prova: só entra com dado real no config.js */
  function el(tag, txt, cls) { var e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; }
  if (LP.google && LP.google.nota && LP.google.total) {
    $("g-nota").textContent = LP.google.nota;
    $("g-total").textContent = LP.google.total;
    if (LP.google.url) $("g-link").href = LP.google.url;
    $("selo-google").hidden = false;
  }
  if (LP.depoimentos && LP.depoimentos.length) {
    LP.depoimentos.forEach(function (d) {
      var b = el("blockquote", d.texto);
      b.appendChild(el("footer", [d.nome, d.origem].filter(Boolean).join(" · ")));
      $("depoimentos").appendChild(b);
    });
    $("prova").hidden = false;
  }
  if (LP.casos && LP.casos.length) {
    LP.casos.forEach(function (c) {
      var art = el("article", "", "caso"), fotos = el("div", "", "caso__fotos"), dl = el("dl");
      [["antes", "Diagnóstico"], ["depois", "Conclusão"]].forEach(function (p) {
        var f = el("figure"), i = el("img");
        i.src = c[p[0]]; i.alt = p[1] + ": " + (c.queixa || ""); i.loading = "lazy";
        f.appendChild(i); f.appendChild(el("figcaption", p[1])); fotos.appendChild(f);
      });
      [["Queixa", c.queixa], ["O que foi feito", c.feito], ["Intervalo", c.intervalo]].forEach(function (p) {
        if (p[1]) { dl.appendChild(el("dt", p[0])); dl.appendChild(el("dd", p[1])); }
      });
      art.appendChild(fotos); art.appendChild(dl); $("lista-casos").appendChild(art);
    });
    $("casos").hidden = false;
  }

  /* Cookies */
  var caixa = $("consent");
  function decidir(sim) {
    try { localStorage.setItem("lp_consent", sim ? "sim" : "nao"); } catch (e) {}
    window.LP_CONSENT = sim ? "sim" : "nao";
    var v = sim ? "granted" : "denied";
    gtag("consent", "update", { ad_storage: v, ad_user_data: v, analytics_storage: v });
    caixa.hidden = true;
  }
  if (!window.LP_CONSENT && LP.gtmId) caixa.hidden = false;
  $("c-sim").addEventListener("click", function () { decidir(true); });
  $("c-nao").addEventListener("click", function () { decidir(false); });
  $("abrir-consent").addEventListener("click", function () { caixa.hidden = false; });
})();
