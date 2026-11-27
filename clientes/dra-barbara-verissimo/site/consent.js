/* Consent Mode v2: tudo negado até a visitante aceitar. Roda antes de qualquer tag. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var escolha = null;
  try { escolha = localStorage.getItem("lp_consent"); } catch (e) {}
  var ok = escolha === "sim";
  gtag("consent", "default", {
    ad_storage: ok ? "granted" : "denied",
    ad_user_data: ok ? "granted" : "denied",
    ad_personalization: "denied", // tema de saúde: sem remarketing personalizado
    analytics_storage: ok ? "granted" : "denied",
    wait_for_update: 500
  });
  window.LP_CONSENT = escolha;

  var id = window.LP && window.LP.gtmId;
  if (!id) return;
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
})();
