// =====================================================================
//  ROTEIRO — Caçados Pelo Fim · Não Cadastrados
//
//  Cada cena (uma imagem) tem:
//    img:     nome do arquivo em /img (sem .webp) — "preto" é a tela escura
//    music:   música a partir desta cena (continua até outra cena trocar; "none" = silêncio)
//    ambient: som/clima de fundo a partir desta cena: vento, fogueira, cidade, chuva, grilos, none
//    lines:   lista de falas { speaker, text, name?, clue?, if?, pos?, sfx?, fx? }
//               speaker: chave de CHARACTERS ("" = narração)
//               name:    nome na etiqueta só nesta fala (opcional)
//               clue:    página do caderno desenhada quando esta fala aparece (chave de CLUES)
//               if:      só aparece com a página/marca: "x", "!x" (sem), "a|b" (qualquer), "a&b" (as duas)
//               sfx:     efeito sonoro ao mostrar a fala (vários separados por vírgula)
//               fx:      efeito visual: tremor, clarao, azul, glitch, piscar, zoom, alarme, escurecer
//    next:    próxima cena — ou desvios: [{ if: "marca", to: "cena" }, { to: "cena" }]
//    choices: [{ label, to, set? }] — set: marcas de decisão que a escolha liga
//    end:     true → tela de fim
// =====================================================================

const STORY_TITLE = "Caçados Pelo Fim";
const STORY_SUBTITLE = "Não Cadastrados";
const START = "cena_1";

// Nome exibido na etiqueta e cor da etiqueta de cada personagem
const CHARACTERS = {
  lina: { name: "Lina", color: "#ff9aa8" },
  elias: { name: "Elias", color: "#7fb2ff" },
  comerciante: { name: "Comerciante", color: "#ffc46b" },
  agente: { name: "Agente", color: "#8f9bb3" },
  homem: { name: "Homem", color: "#b3a79b" },
  senhor: { name: "Senhor de chapéu", color: "#d9b27c" },
};

// Páginas do caderno da Lina: desenhadas nas falas (clue), aparecem no caderno e na tela de fim
const CLUES = {
  cidade_sonhada: { name: "A cidade dos sonhos", text: "Prédios brilhantes, rios azuis e árvores verdes: a Neo-América que Lina desenhava antes de conhecê-la." },
  pulseiras: { name: "O bipe das pulseiras", text: "Na fila da muralha, cada trabalhador recebe uma pulseira para entrar. Todo bipe faz Lina franzir a testa." },
  mentira: { name: "Mais seguro para quem?", text: "Elias diz que morar fora da muralha é mais seguro. Lina sabe quando ele não fala a verdade." },
  sucata: { name: "As áreas contaminadas", text: "À noite, Elias recolhe sucata nas áreas contaminadas. É o único trabalho que sobrou para eles." },
  medo: { name: "Eles têm medo", text: "Os policiais não odeiam quem vem de fora. Têm medo de que eles tragam problemas para a cidade." },
  nao_cadastrados: { name: "Não cadastrados", text: "É assim que os agentes chamam quem mora fora da muralha: gente sem cadastro, sem pulseira, sem lugar." },
  fruta: { name: "Uma fruta de laboratório", text: "A primeira maçã de Lina tinha gosto bom — mesmo feita em laboratório. Elias daria tudo para ver um pomar." },
  contaminada: { name: "A loja “contaminada”", text: "Um casal saiu da loja de frutas quando viu Lina entrar. Para eles, quem vem de fora contamina tudo." },
  arvore: { name: "As árvores de antes", text: "As árvores já foram grandes o suficiente para esconder casas inteiras embaixo delas." },
  realocacao: { name: "Juntos pelo futuro", text: "Um holograma na cidade anuncia o Programa de Realocação Voluntária. Ninguém explica para onde as pessoas vão." },
  esperanca: { name: "O pão de amanhã", text: "Para Elias, o futuro é o pão guardado para depois. E a esperança é o dia em que ele não vai mais endurecer." },
  futuro_velho: { name: "Um pedacinho de cada vez", text: "Um senhor de chapéu ensinou que o futuro, quando acaba para um, passa para os outros." },
  solo: { name: "A terra que morreu", text: "Depois da guerra, o solo ficou estéril. Fora da cidade só há terra seca, plantações podres e ossos." },
  maos_dadas: { name: "Todos juntos", text: "Na última página, Lina desenha várias pessoas de mãos dadas, sorrindo. Ela acredita pelos dois." },
};

// Marcas de decisão: ligadas pelas escolhas (set), valem nas condições (if)
const FLAGS = {
  perguntou_muralha: "Perguntou por que moram fora da muralha",
  perguntou_noite: "Perguntou aonde Elias vai à noite",
  perguntou_policia: "Perguntou a Elias sobre os policiais",
  encarou_agentes: "Encarou os agentes",
  mordeu: "Mordeu a maçã",
  esperou: "Esperou para mostrar a maçã a Elias",
  ouviu_elias: "Ouviu Elias explicar o futuro",
  ouviu_senhor: "Ouviu o senhor de chapéu explicar o futuro",
};

const SCENES = {
  // ======================== A VILA ========================
  cena_1: {
    img: "cena_1",
    music: "manha",
    ambient: "fogueira",
    lines: [
      { speaker: "", fx: "zoom", text: "Lina atravessa as vielas de barro sob o amanhecer." },
      { speaker: "", text: "Do lado de fora da muralha, as casas são feitas do que sobrou: zinco, madeira e esperança." },
    ],
    next: "cena_2",
  },

  cena_2: {
    img: "cena_2",
    lines: [
      { speaker: "", sfx: "pagina", text: "Ela abre o caderno que carrega nas mãos e o folheia." },
      { speaker: "", clue: "cidade_sonhada", text: "Prédios brilhantes, rios azuis e árvores verdejantes. Uma cidade inteira desenhada de memória — de uma memória que não é dela." },
    ],
    next: "cena_3",
  },

  cena_3: {
    img: "cena_3",
    ambient: "vento",
    lines: [
      { speaker: "", sfx: "pagina", text: "O vento levanta mechas de seus cabelos e vira as páginas sozinho." },
      { speaker: "", text: "Junto, sobem as cinzas das fogueiras espalhadas entre as casas." },
    ],
    next: "cena_4",
  },

  cena_4: {
    img: "cena_4",
    ambient: "fogueira",
    lines: [
      { speaker: "", sfx: "criancas", text: "Crianças brincam descalças na lama, enquanto os mais velhos observam o horizonte." },
      { speaker: "", text: "Máquinas vermelhas soltam cabos que se conectam a todas as construções, como raízes de metal." },
    ],
    next: "cena_5",
  },

  cena_5: {
    img: "cena_5",
    music: "muralha",
    ambient: "vento",
    lines: [
      { speaker: "", fx: "zoom", text: "Ao longe, a muralha corta o céu como uma montanha." },
      { speaker: "", text: "Linhas púrpuras percorrem a superfície, enquanto câmeras encaram a vila sem piscar." },
      { speaker: "elias", name: "Voz rouca", text: "Lina!" },
    ],
    next: "cena_6",
  },

  cena_6: {
    img: "cena_6",
    music: "manha",
    lines: [
      { speaker: "", sfx: "metal", text: "Um homem surge vestindo um traje de proteção, com dois contêineres de metal sobre os ombros." },
    ],
    next: "cena_7",
  },

  cena_7: {
    img: "cena_7",
    lines: [
      { speaker: "", text: "Ao remover o traje, ele revela uma barba malfeita que esconde parte das cicatrizes que sobem pelo rosto." },
      { speaker: "", text: "A menina corre até ele." },
    ],
    next: "cena_8",
  },

  cena_8: {
    img: "cena_8",
    lines: [
      { speaker: "lina", text: "Hoje eu posso entrar na cidade?" },
      { speaker: "elias", text: "Só até o setor comercial. E não desgruda de mim." },
    ],
    next: "cena_9",
  },

  cena_9: {
    img: "cena_9",
    lines: [
      { speaker: "", text: "Lina sorri. Um sorriso inteiro, do tamanho do dia que vem pela frente." },
    ],
    next: "caminho_muralha",
  },

  caminho_muralha: {
    img: "preto",
    lines: [
      { speaker: "", text: "Os dois caminham juntos pela estrada de terra, até onde a vila termina e a sombra da muralha começa." },
    ],
    next: "cena_10",
  },

  // ======================== A MURALHA ========================
  cena_10: {
    img: "cena_10",
    music: "muralha",
    lines: [
      { speaker: "", fx: "zoom", text: "A fila diante da muralha cresce conforme o amanhecer avança." },
      { speaker: "", text: "Várias pessoas aguardam diante dos portões, enquanto soldados observam tudo do alto das torres." },
    ],
    next: "cena_11",
  },

  cena_11: {
    img: "cena_11",
    lines: [
      { speaker: "", sfx: "bipe", text: "Máquinas ao longo da fila distribuem pulseiras entre os trabalhadores." },
      { speaker: "", sfx: "bipe,bipe", clue: "pulseiras", text: "Toda vez que um dispositivo é colocado, um bipe ecoa pelo ar. Lina franze a testa sempre que ouve." },
      { speaker: "", text: "Mesmo assim, permanece em silêncio enquanto observa tudo em volta." },
    ],
    choices: [
      { label: "Perguntar por que eles moram fora da muralha", to: "escolha_a1", set: ["perguntou_muralha"] },
      { label: "Perguntar aonde Elias vai durante a noite", to: "escolha_a2", set: ["perguntou_noite"] },
    ],
  },

  // ---- A1: por que moramos aqui fora? ----
  escolha_a1: {
    img: "escolha_a",
    lines: [
      { speaker: "lina", text: "Elias… por que a gente mora fora da muralha?" },
      { speaker: "elias", text: "Porque é mais seguro." },
      { speaker: "lina", text: "Para quem?" },
      { speaker: "", text: "Elias mantém os olhos fixos nos portões." },
      { speaker: "elias", text: "Para nós." },
      { speaker: "", text: "Lina aperta os olhos." },
      { speaker: "lina", clue: "mentira", text: "Isso é mentira, né?" },
      { speaker: "", text: "Ele não responde. Só aperta um pouco mais a mão dela." },
    ],
    next: "cena_12",
  },

  // ---- A2: aonde você vai à noite? ----
  escolha_a2: {
    img: "escolha_a",
    lines: [
      { speaker: "lina", text: "Aonde você vai durante a noite?" },
      { speaker: "elias", text: "Recolher sucata nas áreas contaminadas." },
      { speaker: "lina", text: "E por que você tem que fazer isso?" },
      { speaker: "elias", clue: "sucata", text: "É o único trabalho que restou para nós. É o que mantém a nossa liberdade." },
    ],
    next: "escolha_a2_silencio",
  },

  escolha_a2_silencio: {
    img: "preto",
    lines: [
      { speaker: "", text: "Ele a encara pela primeira vez, como se fosse dizer mais alguma coisa. Mas não diz." },
    ],
    next: "cena_12",
  },

  // ======================== A CIDADE ========================
  cena_12: {
    img: "cena_12",
    music: "cidade",
    ambient: "cidade",
    lines: [
      { speaker: "", fx: "zoom", text: "Quando enfim atravessam os portões, os olhos da menina brilham." },
      { speaker: "", text: "Prédios se estendem até esconder o céu." },
    ],
    next: "cena_13",
  },

  cena_13: {
    img: "cena_13",
    lines: [
      { speaker: "", text: "Hologramas dançam entre avenidas suspensas. Trens cruzam estruturas acima das ruas, enquanto anúncios luminosos cobrem os edifícios." },
      { speaker: "", text: "As ruas são limpas. Os vidros refletem a luz. Lina gira no lugar para ver todas as telas ao mesmo tempo." },
      { speaker: "elias", text: "Bonita, né?" },
      { speaker: "", text: "Ela balança a cabeça devagar. É mais bonita do que qualquer desenho." },
    ],
    next: "cena_14",
  },

  cena_14: {
    img: "cena_14",
    music: "muralha",
    lines: [
      { speaker: "", text: "Enquanto caminham pela calçada, Lina encara os policiais que vigiam quem passa." },
      { speaker: "", text: "Ela aperta o casaco de Elias ao passar pelos soldados armados." },
    ],
    choices: [
      { label: "Perguntar a Elias sobre os policiais", to: "escolha_b1", set: ["perguntou_policia"] },
      { label: "Encarar os agentes de volta", to: "escolha_b2", set: ["encarou_agentes"] },
    ],
  },

  // ---- B1: eles odeiam a gente? ----
  escolha_b1: {
    img: "escolha_b",
    lines: [
      { speaker: "lina", text: "Eles odeiam a gente?" },
      { speaker: "elias", text: "Não. Só têm medo." },
      { speaker: "lina", text: "Medo de quê?" },
      { speaker: "", text: "Elias hesita antes de responder." },
      { speaker: "elias", clue: "medo", text: "De que a gente traga problemas para a cidade." },
    ],
    next: "cena_16",
  },

  // ---- B2: o sussurro do agente ----
  escolha_b2: {
    img: "escolha_b",
    lines: [
      { speaker: "", text: "Lina sustenta o olhar de um dos agentes. Ele se inclina na direção deles." },
      { speaker: "agente", clue: "nao_cadastrados", text: "Saiam logo daqui, não cadastrados." },
      { speaker: "lina", text: "Ele está falando da gente?" },
      { speaker: "elias", text: "Não se preocupe com eles. Só estão com medo de quem vive lá fora." },
      { speaker: "lina", text: "Mas não é mais seguro viver lá fora?" },
      { speaker: "elias", text: "Para nós é. Para eles, não." },
    ],
    next: "cena_16",
  },

  cena_16: {
    img: "cena_16",
    music: "cidade",
    lines: [
      { speaker: "", text: "As placas indicam a entrada do setor comercial." },
      { speaker: "", text: "Trabalhadores trocam sucata por combustível, e peças metálicas por comida e remédios." },
      { speaker: "", sfx: "metal", text: "Lina observa Elias entrar em uma loja e deixar o contêiner metálico no balcão." },
      { speaker: "elias", text: "Agora, vamos às compras." },
    ],
    next: "cena_17",
  },

  cena_17: {
    img: "cena_17",
    lines: [
      { speaker: "", text: "A dupla passa o dia entrando em lojas de roupas, farmácias e materiais de construção." },
      { speaker: "", text: "Lina toca em tudo com os olhos e em nada com as mãos." },
    ],
    next: "cena_18",
  },

  cena_18: {
    img: "cena_18",
    lines: [
      { speaker: "", text: "Até que encontra uma loja cheia de frutas." },
      { speaker: "lina", text: "Isso é de verdade?" },
      { speaker: "", text: "A comerciante ri." },
      { speaker: "comerciante", text: "Descubra você mesma." },
      { speaker: "", text: "Lina estica a mão e pega uma maçã vermelha. É mais pesada do que ela imaginava." },
    ],
    choices: [
      { label: "Morder a maçã agora", to: "escolha_c1", set: ["mordeu"] },
      { label: "Mostrar a maçã para Elias primeiro", to: "escolha_c2", set: ["esperou"] },
    ],
  },

  // ---- C1: a primeira mordida ----
  escolha_c1: {
    img: "cena_18",
    lines: [
      { speaker: "", sfx: "maca", text: "Lina dá uma mordida, e um sorriso surge em seu rosto." },
      { speaker: "lina", text: "É muito bom!" },
      { speaker: "elias", clue: "fruta", text: "Para uma fruta feita em laboratório… Como eu daria tudo para ver um pomar cheio delas." },
    ],
    next: "cena_19",
  },

  // ---- C2: o casal ----
  escolha_c2: {
    img: "cena_18",
    lines: [
      { speaker: "", text: "Lina se vira para mostrar a maçã a Elias. Antes que possa dar a primeira mordida, um casal entra na loja." },
      { speaker: "", text: "O homem olha para as roupas dela. Depois, para as botas sujas de barro." },
      { speaker: "homem", clue: "contaminada", text: "Vamos embora, querida. Esta loja foi contaminada." },
      { speaker: "", text: "O casal se retira." },
      { speaker: "", text: "Lina devolve a maçã ao lugar e deixa a loja em silêncio, junto de Elias." },
    ],
    next: "cena_19",
  },

  cena_19: {
    img: "cena_19",
    music: "lembranca",
    lines: [
      { speaker: "", fx: "zoom", text: "Mais à frente, Lina vê uma árvore. É menor do que qualquer poste da avenida." },
      { speaker: "lina", text: "Elias…" },
      { speaker: "", text: "A voz dela sai como um sussurro." },
      { speaker: "lina", text: "As árvores eram todas assim?" },
      { speaker: "", text: "Ele observa a planta por alguns segundos antes de responder." },
      { speaker: "elias", text: "Não. Eram maiores." },
      { speaker: "lina", text: "Quanto maiores?" },
      { speaker: "elias", clue: "arvore", text: "Grandes o suficiente para esconder casas inteiras embaixo delas." },
    ],
    next: "compras",
  },

  compras: {
    img: "preto",
    music: "cidade",
    lines: [
      { speaker: "", text: "Pelo resto do dia, a dupla entra e sai de lojas. As bolsas se esvaziam e, logo em seguida, voltam a se encher de mercadorias." },
    ],
    next: "cena_20",
  },

  // ======================== A VOLTA ========================
  cena_20: {
    img: "cena_20",
    music: "tarde",
    ambient: "chuva",
    lines: [
      { speaker: "", sfx: "trovao", text: "Na volta, pingos de chuva descem sobre a muralha." },
      { speaker: "", sfx: "bipe", text: "Os trabalhadores atravessam os portões enquanto devolvem as pulseiras. Bipe. Bipe. Bipe." },
    ],
    next: "cena_21",
  },

  cena_21: {
    img: "cena_21",
    music: "lembranca",
    lines: [
      { speaker: "", fx: "zoom", text: "Grudado em uma parede, um holograma chama a atenção de Lina." },
      { speaker: "", clue: "realocacao", text: "“Programa de Realocação Voluntária — Juntos pelo futuro.”" },
    ],
    choices: [
      { label: "Puxar o casaco de Elias e perguntar", to: "escolha_d", set: ["ouviu_elias"] },
      { label: "Ler a palavra em voz alta, para ninguém", to: "escolha_d_1", set: ["ouviu_senhor"] },
    ],
  },

  // ---- D: o pão de amanhã ----
  escolha_d: {
    img: "escolha_d",
    lines: [
      { speaker: "lina", text: "Elias, o que é futuro?" },
      { speaker: "", text: "Elias demora um pouco, olhando o céu cinza." },
      { speaker: "elias", text: "Sabe quando você guarda metade do pão para comer depois? O futuro é esse “depois”." },
      { speaker: "lina", text: "Mas a mamãe diz que fazer isso deixa o pão duro e com gosto ruim." },
      { speaker: "elias", clue: "esperanca", text: "É por isso que, junto do futuro, existe a esperança. Um dia o pão não vai mais endurecer, e o gosto vai ser sempre o mesmo. E vai ter até outros tipos de pão que você nunca viu." },
      { speaker: "lina", text: "Então um dia todos nós vamos viver juntos, no mesmo lugar?" },
      { speaker: "elias", text: "Sim. Basta acreditar e trabalhar para que isso aconteça." },
    ],
    next: "cena_22",
  },

  // ---- D_1: o senhor de chapéu ----
  escolha_d_1: {
    img: "escolha_d_1",
    lines: [
      { speaker: "lina", text: "Juntos… pelo futuro. Elias, o que é futuro?" },
      { speaker: "senhor", text: "Era uma coisa que a gente gastava sem acreditar que poderia acabar um dia." },
      { speaker: "", text: "Quem responde é um senhor que caminha ao lado deles." },
      { speaker: "lina", text: "E acabou?" },
      { speaker: "senhor", text: "Quase." },
      { speaker: "", text: "Ele ajeita o chapéu." },
      { speaker: "senhor", text: "Mas o futuro é uma coisa engraçada, menina. Quando acaba para um, ele passa para outro." },
      { speaker: "lina", text: "E para onde vai o seu?" },
      { speaker: "", text: "O velho olha para ela e depois encara o céu cinza por um bom tempo." },
      { speaker: "senhor", clue: "futuro_velho", text: "Para todos. Um pedacinho de cada vez." },
    ],
    next: "cena_22",
  },

  cena_22: {
    img: "cena_22",
    music: "tarde",
    ambient: "vento",
    lines: [
      { speaker: "", fx: "zoom", text: "Assim que deixam Neo-América para trás, Lina observa os campos cinzentos além da cidade." },
      { speaker: "", text: "À frente: terra seca, plantações apodrecidas e ossos de animais." },
      { speaker: "lina", if: "nao_cadastrados", text: "Elias… o que é não cadastrado?" },
      { speaker: "elias", if: "nao_cadastrados", text: "É o nome que eles dão para quem não tem pulseira. Para quem não existe nos computadores deles." },
      { speaker: "lina", if: "contaminada", text: "A loja não estava contaminada, né?" },
      { speaker: "elias", if: "contaminada", text: "Não. Estava cheia de gente com medo." },
      { speaker: "lina", text: "Por que ninguém planta comida aqui fora?" },
      { speaker: "", text: "Elias suspira." },
      { speaker: "elias", clue: "solo", text: "Porque o solo morreu. Depois da guerra, o planeta ficou estéril. Os alienígenas não pouparam esforços… mas é o próprio planeta que não nos quer mais aqui." },
      { speaker: "", text: "Lina permanece em silêncio." },
      { speaker: "lina", text: "Então não existe mais nenhum lugar seguro?" },
      { speaker: "elias", text: "Não como antes." },
      { speaker: "lina", text: "E Neo-América?" },
    ],
    next: "cena_23",
  },

  cena_23: {
    img: "cena_23",
    lines: [
      { speaker: "", text: "Elias olha para a muralha ao longe. As luzes púrpuras continuam brilhando acima das torres." },
      { speaker: "elias", text: "Neo-América não é segura, Lina. Não dá para confiar em quem manda nela." },
      { speaker: "lina", if: "ouviu_elias", text: "Mas e a esperança? E o futuro? Você disse que era só acreditar." },
      { speaker: "lina", if: "ouviu_senhor", text: "Mas aquele senhor disse que o futuro passa de um para o outro. Um pedacinho de cada vez." },
      { speaker: "elias", text: "Acho que eu não acredito mais como antes." },
      { speaker: "", text: "Ela aperta o caderno contra o peito." },
      { speaker: "lina", text: "Então deixa que eu acredito por nós dois." },
    ],
    next: "cena_24",
  },

  // ======================== A NOITE ========================
  cena_24: {
    img: "cena_24",
    music: "noite",
    ambient: "grilos",
    lines: [
      { speaker: "", text: "As janelas das casas vibram contra o vento." },
      { speaker: "", sfx: "luzes", text: "Elias a encara no exato momento em que as luzes se acendem. Cordões de LED brilham ao longo das ruas da vila." },
      { speaker: "elias", text: "E eu vou continuar trabalhando, para que o seu futuro chegue logo." },
    ],
    next: "cena_25",
  },

  cena_25: {
    img: "cena_25",
    lines: [
      { speaker: "", fx: "zoom", text: "Naquela noite, Lina sobe no telhado da casa onde mora." },
      { speaker: "", text: "Dali, ela enxerga a muralha iluminada no horizonte." },
    ],
    next: "cena_26",
  },

  cena_26: {
    img: "cena_26",
    lines: [
      { speaker: "", sfx: "pagina,lapis", text: "Ao abrir o caderno, ela desenha a cidade. Tudo o que viu durante o dia." },
      { speaker: "", if: "fruta", sfx: "lapis", text: "Num canto, desenha um pomar enorme, cheio de maçãs. Para Elias." },
      { speaker: "", if: "contaminada", sfx: "lapis", text: "Num canto, desenha a loja de frutas com a porta aberta e uma fila de gente de todo tipo." },
      { speaker: "", if: "arvore", text: "No meio da avenida, uma árvore grande o suficiente para esconder uma casa inteira." },
      { speaker: "", sfx: "pagina,lapis", clue: "maos_dadas", text: "E, na última página, desenha várias pessoas de mãos dadas. Todas sorrindo." },
    ],
    end: true,
    endHeading: "Fim",
    endTitle: "Um dia em Neo-América",
    endNote: "Fim da Extensão do Capítulo 1 — Não Cadastrados",
    endMusic: "noite",
  },
};
