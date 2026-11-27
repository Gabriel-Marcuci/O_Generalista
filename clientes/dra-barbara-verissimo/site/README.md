# LP Dra. Bárbara Veríssimo

Site estático (HTML, CSS, JS) com uma função serverless opcional. Sem build.

## Subir na Vercel

1. vercel.com → Add New → Project → importar este repositório.
2. **Root Directory:** `clientes/dra-barbara-verissimo/site`. Framework: Other. Build e Output em branco.
3. Deploy. A Vercel entrega uma URL `*.vercel.app` para revisar.
4. Settings → Domains → adicionar `agendar.drabarbaraverissimo.com.br` (ou o `www`). A Vercel mostra o CNAME a criar no Registro.br.

Pela linha de comando: `cd clientes/dra-barbara-verissimo/site && npx vercel --prod`.

## Antes de ligar os anúncios

- [ ] `config.js`: `gtmId` preenchido.
- [ ] No GTM: tag de conversão do Google Ads disparando no evento `lead_form_submit`; `whatsapp_click` e `cta_click` como secundárias.
- [ ] Vercel → Settings → Environment Variables: `LEAD_WEBHOOK_URL` com o webhook da planilha de leads (Apps Script, Make ou n8n). Sem ela os leads do formulário não são gravados em lugar nenhum além do WhatsApp.
- [ ] `privacidade.html`: trocar os quatro campos entre colchetes.
- [ ] `index.html`: se o domínio final não for o `www`, ajustar `canonical` e o JSON-LD.
- [ ] `config.js`: `google`, `depoimentos` e `casos` com dados reais (cada bloco aparece sozinho quando preenchido).
- [ ] Texto validado pela Dra. e, na dúvida, pelo CRO-MG.
- [ ] Teste real no celular: enviar o formulário e conferir a mensagem chegando no WhatsApp da clínica.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `config.js` | Tudo que muda sem mexer em código: WhatsApp, GTM, modo do CTA, títulos por anúncio, provas |
| `index.html` / `styles.css` | A página |
| `main.js` | CTAs, micro-formulário, título dinâmico, eventos |
| `consent.js` | Consent Mode v2 e carga do GTM |
| `api/lead.js` | Repassa leads e cliques para o webhook |
| `privacidade.html` | Política de privacidade |

## Parâmetros de URL

- `?h=natural|contorno|flacidez|pele|linhas` — título e mensagem do WhatsApp por grupo de anúncio.
- `?cta=direto|microform` — força o modo do botão, para teste.
