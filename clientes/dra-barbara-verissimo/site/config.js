/* Único arquivo que você edita para colocar a LP no ar.
   Nada aqui é inventado: o que está vazio fica oculto na página até ser preenchido com dado real. */
window.LP = {
  // WhatsApp que recebe os pacientes (DDI + DDD + número, só dígitos)
  whatsapp: "5531987055005",

  // Google Tag Manager (ex.: "GTM-XXXXXXX"). Vazio = nenhuma tag carrega.
  gtmId: "",

  // Como os botões de agendar funcionam:
  // "microform" = pede nome + WhatsApp e só então abre a conversa (lead fica salvo, conversão confiável)
  // "direto"    = abre o WhatsApp no clique (menos atrito, lead só existe se ela enviar a mensagem)
  // Teste os dois: sem ?cta= na URL vale o valor abaixo; ?cta=direto ou ?cta=microform força um deles.
  modoCta: "microform",

  // Casos próprios da Dra. (diagnóstico + conclusão), cada um com termo de consentimento assinado.
  // Ex.: { antes: "/img/caso1-antes.webp", depois: "/img/caso1-depois.webp",
  //        queixa: "Perda de contorno", feito: "Reestruturação facial", intervalo: "90 dias" }
  casos: [],

  // Nota e total de avaliações do Perfil da Empresa no Google. Preencher com o número REAL do dia.
  // Ex.: { nota: "4,9", total: 87, url: "https://g.page/..." }. null = selo oculto.
  google: null,

  // Depoimentos reais, com autorização por escrito da paciente. Vazio = seção oculta.
  // Ex.: { texto: "…", nome: "Marina, 42", origem: "Avaliação no Google" }
  depoimentos: [],

  // Títulos por grupo de anúncio. Use ?h=contorno (etc.) na URL final do anúncio
  // para o título da página repetir a intenção da busca.
  titulos: {
    padrao:   ["Harmonização facial em Belo Horizonte para quem quer", "continuar parecendo você."],
    natural:  ["Harmonização facial natural em Belo Horizonte:", "o rosto continua sendo o seu."],
    contorno: ["Sustentação e contorno do rosto, tratados", "sem mudar quem você é."],
    flacidez: ["Flacidez e perda de contorno facial, tratadas", "com leitura individual do seu rosto."],
    pele:     ["Qualidade de pele em Belo Horizonte:", "viço e firmeza tratados de dentro para fora."],
    linhas:   ["Linhas de expressão suavizadas,", "com a sua expressão preservada."]
  },

  // Mensagem que já chega escrita no WhatsApp, por grupo de anúncio
  mensagens: {
    padrao:   "Olá! Vim pelo site e gostaria de agendar uma avaliação com a Dra. Bárbara.",
    natural:  "Olá! Vim pelo site. Quero uma avaliação de harmonização facial com resultado natural.",
    contorno: "Olá! Vim pelo site. Quero avaliar sustentação e contorno do rosto com a Dra. Bárbara.",
    flacidez: "Olá! Vim pelo site. Quero avaliar flacidez e contorno facial com a Dra. Bárbara.",
    pele:     "Olá! Vim pelo site. Quero uma avaliação de qualidade de pele com a Dra. Bárbara.",
    linhas:   "Olá! Vim pelo site. Quero avaliar linhas de expressão com a Dra. Bárbara."
  }
};
