# Dra. Bárbara Veríssimo — estratégia de LP + Google Ads

Feito em 27/11/2026. O que é fato observado está separado do que é hipótese a testar.

## 1. Ponto de partida

| Item | Situação hoje |
|---|---|
| Site | GreatPages, institucional, um botão de WhatsApp |
| Rastreamento | Nenhuma tag do Google ou da Meta no HTML |
| Domínio | Registro.br, no nome dela, DNS no próprio Registro.br |
| Instagram | 2.417 seguidores, 173 posts (print de 26/11/2026) |
| Local | Clínica Suntor, Rua Wilson Rocha Lima, 80, Santa Lúcia, BH |
| Conta de Google Ads | Não sabemos se existe |

## 2. Benchmark (14 páginas lidas, 11 do Brasil)

Leitura do texto das páginas, sem ver layout nem velocidade. Não foi possível confirmar quem anuncia hoje.

**O que as melhores fazem**
- 8 de 11 páginas brasileiras mandam todo CTA para o WhatsApp com mensagem pronta.
- A mais forte de BH (Dra. Mayara Sasaki) pede nome + WhatsApp num micro-formulário antes de abrir a conversa e mostra a nota do Google (5,0 com 160 avaliações) no topo.
- Título com a cidade, antes/depois na segunda dobra, FAQ com as mesmas quatro objeções (dói, fica natural, quanto dura, como é a avaliação).
- Preço quase nunca aparece. Uma única página publica a avaliação (R$ 250, revertida em procedimento).

**Onde elas falham, e onde entramos**
- "Natural" virou discurso padrão: 6 páginas dizem, nenhuma explica o critério. A nossa explica (quatro princípios + "o que você não vai encontrar aqui").
- Antes/depois sem legenda. O nosso bloco de casos só aceita caso com queixa, o que foi feito e intervalo.
- Prova inflada ("referência", "a maior", "resultados garantidos"). Aqui só entra número real.
- Páginas misturam odontologia, capilar, corporal e cursos. A nossa tem um assunto e uma ação.
- Erros técnicos básicos: botão sem destino, contador em zero, link quebrado.
- Ninguém usa "reestruturação facial". Fica como nome do método dentro da página, não como termo de captura no título (ninguém busca isso ainda — hipótese, sem ferramenta de volume).

**Referências de conversão (EUA/global, não há benchmark brasileiro confiável)**
- Mediana de LP em saúde: 5,1%; com tráfego de Google Ads: 4,7% (Unbounce).
- Mobile traz cerca de 7x mais tráfego que desktop (Unbounce). Por isso a página foi desenhada primeiro para celular, com botão fixo.
- 0,1 s a menos de carregamento mobile: +21,6% de avanço em formulários de lead (web.dev, 2019).

Use esses números como régua de ordem de grandeza, não como meta prometida para a cliente.

## 3. A página

**Uma promessa:** harmonização facial em BH para quem quer continuar parecendo ela mesma.
**Uma ação:** agendar avaliação pelo WhatsApp.

| # | Seção | Função na conversão |
|---|---|---|
| 1 | Hero com cidade, CRO e CTA | Repete a busca e dá o próximo passo |
| 2 | Transformar x equilibrar | A paciente se reconhece (medo de ficar artificial) |
| 3 | "O que trouxe você até aqui?" | Organiza por queixa, não por técnica; cada queixa tem CTA próprio |
| 3b | Casos legendados | Oculto até existir caso real com termo assinado |
| 4 | Método + o que não faz | O motivo para escolher ela e não a concorrente |
| 5 | Depoimentos | Oculto até existir depoimento real autorizado |
| 6 | Como funciona a avaliação | Tira o medo do primeiro passo |
| 7 | Quem é | Autoridade, com CRO |
| 8 | FAQ | Objeções: artificial, preço, risco, dor, recuperação, duração |
| 9 | Fechamento | WhatsApp direto + formulário + endereço |

**Mecânica**
- Todo botão abre um micro-formulário (nome + WhatsApp) e segue para o WhatsApp com mensagem pronta. Troca-se para WhatsApp direto em `config.js` ou com `?cta=direto` na URL, para testar os dois.
- `?h=contorno|flacidez|pele|linhas|natural` troca o título e a mensagem do WhatsApp para casar com o grupo de anúncio.
- `gclid` e UTMs ficam guardados e seguem com o lead para a planilha (permite importar conversão offline depois).
- Botão fixo no rodapé do celular quando o CTA do topo sai da tela.
- Sem framework: HTML, CSS e JS puros. Página leve por construção.

## 4. Compliance (o que mudou o texto)

Pesquisa em fontes do CFO, Google e LGPD. Parte foi lida em fonte secundária; validar com o CRO-MG antes de publicar.

| Regra | Como a página trata |
|---|---|
| Nome e CRO em toda comunicação (Código de Ética, art. 43) | CRO no topo, na seção "quem é" e no rodapé |
| Sem promessa de resultado, sensacionalismo ou autopromoção (Res. CFO 196/2019) | Texto fala de avaliação e critério; rodapé avisa que resultados variam |
| Sem preço, gratuidade ou forma de pagamento (art. 44) | "Quanto custa" responde que o valor vem com o plano; nada de "avaliação gratuita" |
| Antes/depois só de caso próprio, com termo, sem imagem "durante" | Bloco de casos nasce oculto e exige legenda |
| Título de especialista em HOF: a Res. CFO 198/2019 foi anulada pelo TRF1 em 19/08/2026, ainda com recurso | Página diz "cirurgiã-dentista", sem "especialista" |
| Google Ads restringe termo de medicamento com prescrição em anúncio, palavra-chave e LP | Página não usa "botox" nem "toxina botulínica"; diz "linhas de expressão" |
| Google proíbe remarketing, Customer Match e semelhantes para procedimentos injetáveis | Estratégia só de pesquisa; `ad_personalization` sempre negado |
| LGPD: interesse em procedimento pode ser dado sensível | Formulário pede só nome e WhatsApp; nome, telefone e tema não vão para o Google |
| Cookies opt-in (guia da ANPD) | Banner com aceitar/recusar, tags negadas por padrão |

**Pendente de confirmação com a Dra. / CRO**
- A imagem de equipamentos e caixas de produto do site atual não foi usada (196/2019 veda identificar materiais; e marca de produto reprova no Google).
- "Beleza Verdadeira®": confirmar que a marca está registrada no INPI para usar o ®.
- As duas fotos do site atual: confirmar que são dela ou que ela tem licença de uso.

## 5. Google Ads

Só rede de pesquisa no começo. Sem Display, sem Performance Max, sem remarketing (política de saúde).

| Grupo | Intenção | URL final |
|---|---|---|
| Harmonização BH | harmonização facial belo horizonte / bh / santa lúcia / dentista | `/` |
| Natural | harmonização facial natural, sem exagero | `/?h=natural` |
| Contorno e flacidez | contorno facial, flacidez no rosto, papada, ultrassom microfocado | `/?h=contorno` ou `/?h=flacidez` |
| Qualidade de pele | bioestimulador de colágeno, skinbooster, pdrn, pele sem viço | `/?h=pele` |
| Linhas de expressão | rugas de expressão, linhas na testa (sem termo de medicamento) | `/?h=linhas` |
| Marca | dra bárbara veríssimo | `/` |

- Correspondência de frase e exata. Raio em torno do Santa Lúcia e bairros de perfil compatível, a definir com ela.
- Negativas desde o dia 1: curso, grátis, gratuito, barato, promoção, preço, vaga, emprego, botoclinic, faculdade, sus.
- Lance: maximizar cliques com teto de CPC nas duas primeiras semanas; migrar para maximizar conversões quando houver volume de `lead_form_submit`.
- Conversão principal: `lead_form_submit`. Secundárias (só observação): `whatsapp_click` e `cta_click`.
- Orçamento e meta de custo por lead: `[DEFINIR COM A DRA.]`. Depende do ticket médio e de quantas avaliações por semana ela absorve.

## 6. Como medir resultado

Funil: clique → `cta_click` → `lead_form_submit` → conversa respondida → avaliação agendada → avaliação realizada → plano fechado.

As três últimas etapas só existem se a secretária marcar na planilha de leads. Sem isso, otimizamos para lead e não para paciente. É o combinado mais importante com a clínica.

**Primeiros testes, um por vez**
1. Micro-formulário x WhatsApp direto (`?cta=`).
2. Título com cidade x título "natural".
3. Com x sem selo de avaliações do Google, quando houver o número.

## 7. Squad

| Frente | Entrega | Status |
|---|---|---|
| Benchmark | 14 páginas analisadas, padrões e lacunas | Feito |
| Compliance | CFO, Google Ads, LGPD | Feito; falta validar com o CRO |
| LP | Site estático pronto para Vercel | Feito; faltam provas reais |
| Tracking | Consent Mode, eventos, planilha de leads | Código pronto; falta GTM, conta de Ads e webhook |
| Tráfego | Estrutura de campanha | Desenhada; falta acesso e orçamento |
| Cliente | Acessos, provas, respostas abaixo | Aguardando |

## 8. O que pedir para a Dra.

1. ID da conta de Google Ads, ou confirmação de que não existe.
2. Acesso de administrador ao Perfil da Empresa no Google (nota e avaliações reais para o topo da página).
3. Chamada de 5 minutos para criar o apontamento no Registro.br.
4. Dois ou três casos próprios (diagnóstico + conclusão) com termo de consentimento, e a queixa, o que foi feito e o intervalo de cada um.
5. A avaliação é cobrada? Se sim, como ela prefere comunicar isso no WhatsApp (na página não entra valor).
6. Atende em São Paulo? Onde e com que frequência?
7. Quem responde o WhatsApp, em que horário, e em quanto tempo.
8. Ticket médio e quantas avaliações novas por semana ela consegue atender.
9. CPF ou CNPJ e e-mail de contato para a Política de Privacidade.
