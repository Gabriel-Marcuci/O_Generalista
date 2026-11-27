// Recebe cliques de WhatsApp e envios do formulário e repassa para uma planilha/CRM.
// Configure LEAD_WEBHOOK_URL nas variáveis de ambiente da Vercel (ex.: webhook do Google Apps Script, Make ou n8n).
// Sem a variável, a função apenas responde 204 e nada é gravado.
const CAMPOS = ["event", "local", "tema", "tema_cta", "modo_cta", "cta", "nome", "fone", "gclid", "gbraid", "wbraid",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "h", "pagina", "consent"];

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return res.status(204).end();

  let dados = req.body;
  if (typeof dados === "string") { try { dados = JSON.parse(dados); } catch { dados = {}; } }
  const limpo = { recebido_em: new Date().toISOString() };
  for (const k of CAMPOS) if (dados && dados[k] != null) limpo[k] = String(dados[k]).slice(0, 200);
  if (!["whatsapp_click", "cta_click", "lead_form_submit"].includes(limpo.event)) return res.status(400).end();

  try {
    await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(limpo) });
  } catch (e) {
    console.error("lead webhook falhou", e.message);
  }
  res.status(204).end();
};
