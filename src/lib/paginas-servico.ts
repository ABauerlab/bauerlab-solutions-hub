/** Conteúdo das páginas de serviço. O layout é único e fica em src/views/Servico.tsx. */
export interface PaginaServico {
  caminho: string;
  nome: string;
  metaTitulo: string;
  metaDescricao: string;
  titulo: string;
  descricao: string;
  intro: string;
  itens: { title: string; description: string; link?: string }[];
  texto?: { titulo: string; paragrafos: string[]; pontos: { titulo: string; texto: string }[] };
  faq: { question: string; answer: string }[];
  cta: { titulo: string; descricao: string };
  /** Projetos do portfólio que aparecem na página. O primeiro vira imagem de abertura quando capa é true. */
  projetos: string[];
  capa?: boolean;
  /** Foto ilustrativa de public/servicos-fotos, para serviços sem tela para mostrar. */
  foto?: string;
}

export const paginasServico = {
  sistemas: {
    caminho: "/sistemas-digital",
    nome: "Sites e sistemas",
    metaTitulo: "Criação de sites e sistemas em Belo Horizonte",
    metaDescricao: "Sites institucionais, lojas virtuais e sistemas web sob medida, com SEO, velocidade e painel para você administrar. Veja projetos no ar.",
    titulo: "Sites e sistemas que resolvem a operação.",
    descricao: "Criamos site institucional, loja virtual, painel interno e plataforma sob medida. O projeto parte do que a empresa precisa fazer, não de um modelo pronto.",
    intro: "Do domínio ao sistema em uso pela equipe, cuidamos de cada parte.",
    itens: [
      { title: "Site institucional", description: "Páginas que explicam o que a empresa faz, carregam rápido e levam o visitante ao contato. Feitas para o seu negócio, com o texto e a estrutura pensados para busca." },
      { title: "Loja virtual", description: "Catálogo, carrinho, frete e pagamento. Também montamos vitrines que fecham o pedido pelo WhatsApp quando esse é o jeito que a empresa vende." },
      { title: "Sistema web", description: "Gestão interna, estoque, agendamento, reservas e painel administrativo. Desenvolvemos o que a operação usa todo dia." },
      { title: "Plataforma sob medida", description: "Quando nenhuma ferramenta do mercado encaixa no processo, criamos a sua, do desenho das telas ao banco de dados." },
      { title: "Google Meu Negócio", description: "Perfil configurado com informação certa, fotos e avaliações organizadas, para a empresa aparecer nas buscas da região." },
      { title: "Automações", description: "Resposta automática, notificação e integração entre sistemas, para tirar trabalho repetitivo da equipe." },
      { title: "Contabilidade digital", description: "Pela ContaLab Digital, a estrutura online anda junto com a parte fiscal, contábil e de MEI.", link: "https://contalabdigital.com.br" },
    ],
    texto: {
      titulo: "O que todo projeto nosso já traz.",
      paragrafos: [
        "Muita empresa contrata um site bonito e recebe um cartão de visita digital. Aqui o site é tratado como ferramenta: precisa ser encontrado, entendido e usado.",
        "Você acompanha a construção, valida cada etapa e continua com suporte depois que tudo está no ar.",
      ],
      pontos: [
        { titulo: "Celular primeiro", texto: "A maior parte das visitas de um negócio local vem do celular. É por essa tela que o projeto começa." },
        { titulo: "Pronto para busca", texto: "Título, descrição, dados estruturados e mapa do site configurados para o Google e para os assistentes de IA." },
        { titulo: "Carregamento rápido", texto: "Código enxuto e imagem no tamanho certo." },
        { titulo: "Painel simples", texto: "Você atualiza o conteúdo sem depender de ninguém." },
      ],
    },
    faq: [
      { question: "O site é feito em template ou sob medida?", answer: "Sob medida. Não usamos templates prontos: cada site é projetado para o negócio específico do cliente." },
      { question: "Consigo atualizar o conteúdo sozinho?", answer: "Sim. Entregamos com painel administrativo simples para você gerenciar o conteúdo sem depender da agência." },
      { question: "Vocês fazem sistemas personalizados, não só sites?", answer: "Sim. Desenvolvemos plataformas sob medida quando nenhuma solução pronta resolve o problema. O Teggly, de reservas para restaurantes, e o SualojaLab, de gestão de lojas, foram construídos pela BauerLab." },
    ],
    cta: { titulo: "Qual parte da operação trava hoje?", descricao: "Conte para a gente. No diagnóstico gratuito mostramos se o caminho é um site, um sistema ou só um ajuste no que você já tem." },
    projetos: ["fluxo-dos-mercados", "lucena-parquet", "obras-andrade-mendes", "sualojalab"],
    capa: true,
  },
  marca: {
    caminho: "/posicionamento-marca",
    nome: "Marca e identidade",
    metaTitulo: "Identidade visual, branding e rebranding em BH",
    metaDescricao: "Posicionamento, identidade visual, rebranding, textos e manual de marca. Uma marca coerente no site, no anúncio, no impresso e no atendimento.",
    titulo: "Uma marca que fala a mesma língua em todo lugar.",
    descricao: "Definimos posicionamento, nome, identidade visual e textos, e aplicamos tudo no site, nas redes e no material impresso.",
    intro: "Da estratégia ao manual, com a marca pronta para ser usada por qualquer pessoa da equipe.",
    itens: [
      { title: "Branding completo", description: "Marca construída do zero: posicionamento, tom de voz, valores e a base que orienta toda a comunicação." },
      { title: "Identidade visual", description: "Logo, cores, tipografia, ícones e padrões que funcionam no digital, no impresso, na fachada e nas redes." },
      { title: "Rebranding", description: "Para a empresa que cresceu e ficou maior que a própria marca. Atualizamos sem jogar fora o que o cliente já reconhece." },
      { title: "Textos da marca", description: "Do slogan às páginas do site, com um tom de voz só." },
      { title: "Posicionamento", description: "Para quem a empresa vende, contra quem compete e por que alguém deveria escolher ela. Essa resposta guia o resto." },
    ],
    texto: {
      titulo: "Posicionamento não é logotipo.",
      paragrafos: [
        "É a forma como a empresa é percebida em cada contato: no site, no Instagram, no cartão, na embalagem e na resposta do WhatsApp.",
        "Quando esses pontos dizem a mesma coisa, o cliente reconhece, lembra e indica.",
      ],
      pontos: [
        { titulo: "Pesquisa antes do desenho", texto: "Analisamos concorrentes, público e mercado antes de criar qualquer coisa." },
        { titulo: "Nome e slogan", texto: "Para marcas novas ou que precisam recomeçar." },
        { titulo: "Aplicações prontas", texto: "Digital, impresso, uniforme e sinalização, já no padrão." },
        { titulo: "Manual de marca", texto: "As regras de uso num documento que qualquer fornecedor entende." },
      ],
    },
    faq: [
      { question: "Vocês fazem só a logo ou a marca inteira?", answer: "A marca inteira: posicionamento, identidade visual completa, manual e aplicações. Não entregamos um logotipo isolado." },
      { question: "Preciso já ter uma marca para contratar rebranding?", answer: "Sim, o rebranding parte de uma marca existente que precisa evoluir. Para marcas novas, o serviço é o branding completo." },
      { question: "Vocês entregam manual de marca?", answer: "Sim, com todas as regras de uso da identidade visual, para manter a coerência em qualquer aplicação futura." },
    ],
    cta: { titulo: "Sua marca diz o que deveria?", descricao: "Fazemos um diagnóstico gratuito e mostramos onde ela se contradiz e o que ajustar primeiro." },
    projetos: ["vista-kodara", "mambaia", "asari"],
  },
  audiovisual: {
    caminho: "/audiovisual",
    nome: "Audiovisual",
    metaTitulo: "Produção de vídeo e fotografia em Belo Horizonte",
    metaDescricao: "Fotografia, vídeo institucional e conteúdo mensal para redes com estúdio no Centro de BH. Pacotes a partir de R$ 950 por mês.",
    titulo: "Foto e vídeo com função definida.",
    descricao: "Produzimos fotografia, vídeo institucional e conteúdo para redes no estúdio da Mambaia, na Praça Sete, ou no seu endereço.",
    intro: "Antes de gravar, definimos onde o material vai ser usado e o que ele precisa provocar.",
    itens: [
      { title: "Fotografia profissional", description: "Produto, ambiente, equipe e evento, com direção de arte e pós-produção." },
      { title: "Vídeo institucional", description: "A história, a estrutura e as pessoas da empresa, para apresentar a clientes e parceiros." },
      { title: "Conteúdo para redes", description: "Reels, stories, fotos e carrosséis planejados para o mês inteiro." },
      { title: "Vídeo para anúncio", description: "Peças curtas e diretas, pensadas junto com a campanha que vai usar cada uma." },
      { title: "Cobertura de eventos", description: "Lançamentos, inaugurações e encontros corporativos registrados em foto e vídeo." },
      { title: "Drone", description: "Imagem aérea para sedes, obras, eventos grandes e projetos de arquitetura." },
    ],
    faq: [
      { question: "Onde é feita a captação de fotos e vídeos?", answer: "No estúdio da Mambaia, marca do grupo BauerLab na Praça Sete, em Belo Horizonte, ou no local do cliente, conforme o projeto." },
      { question: "Quanto custa a produção de conteúdo mensal?", answer: "Os pacotes mensais custam R$ 950, R$ 1.690 ou R$ 2.790, conforme as horas de captação e a quantidade de fotos, vídeos e artes." },
      { question: "Qual é o prazo de entrega?", answer: "Até 7 dias úteis após a captação, conforme o pacote contratado." },
    ],
    cta: { titulo: "O que você precisa gravar?", descricao: "Conte onde o material vai ser usado e a gente monta o roteiro, a captação e a edição." },
    projetos: ["mambaia"],
  },
  impressos: {
    caminho: "/materiais-fisicos",
    foto: "impressos",
    nome: "Materiais impressos",
    metaTitulo: "Materiais impressos e gráfica em Belo Horizonte",
    metaDescricao: "Cartões, adesivos, embalagens, banners e papelaria com design e produção acompanhada até a entrega. Impressos no padrão da sua marca.",
    titulo: "O impresso no mesmo padrão do digital.",
    descricao: "Desenhamos e produzimos cartão, adesivo, embalagem, banner e papelaria dentro da identidade da sua marca, com a produção acompanhada até a entrega.",
    intro: "Do arquivo ao acabamento, a peça que chega é a que foi aprovada.",
    itens: [
      { title: "Cartões de visita", description: "Com acabamentos como hot stamping, verniz localizado e papel texturizado." },
      { title: "Adesivos e etiquetas", description: "Para embalagem, produto, vitrine e veículo." },
      { title: "Displays, banners e totens", description: "Material para ponto de venda, evento e fachada." },
      { title: "Folders e catálogos", description: "Peças para apresentação comercial, feira e reunião." },
      { title: "Embalagens e papelaria", description: "Envelope, papel timbrado, pasta, etiqueta e embalagem personalizada." },
      { title: "Controle de qualidade", description: "Conferimos cor, material e acabamento em cada etapa da produção." },
    ],
    texto: {
      titulo: "O que o cliente pega na mão também fala.",
      paragrafos: [
        "O cartão entregue na reunião, o adesivo na embalagem e o display na loja são contatos com a marca tanto quanto o site.",
        "Por isso cor, tipografia, papel e acabamento saem do mesmo sistema visual. O pedido online é feito pela Sua Gráfica BH, marca do grupo.",
      ],
      pontos: [
        { titulo: "Design incluído", texto: "Criamos a arte ou ajustamos a que você já tem." },
        { titulo: "Acabamento certo", texto: "Laminação, verniz, relevo seco e hot stamping quando fazem sentido para a peça." },
        { titulo: "Material adequado", texto: "Papel e substrato escolhidos pelo uso, não pelo catálogo." },
      ],
    },
    faq: [
      { question: "Vocês fazem só o design ou também a impressão?", answer: "Os dois. Fazemos o design e acompanhamos a produção até a entrega, para que cor e acabamento fiquem fiéis ao projeto aprovado." },
      { question: "Que tipo de material vocês produzem?", answer: "Cartões de visita, adesivos, displays, banners, totens, folders, catálogos, embalagens e papelaria institucional." },
      { question: "O material segue o manual de marca?", answer: "Sim. Cada peça é projetada dentro do sistema visual da marca, com cores, tipografia e acabamento definidos nele." },
    ],
    cta: { titulo: "Precisa imprimir o quê?", descricao: "Mande a peça, a quantidade e o prazo. Se ainda não tem a arte, a gente cria." },
    projetos: ["sua-grafica-bh"],
    capa: true,
  },
  ativacao: {
    caminho: "/ativacao-de-marca",
    nome: "Ativação de marca",
    metaTitulo: "Ativação de marca e ações presenciais em BH",
    metaDescricao: "Ações presenciais, estandes, cenografia e fotos instantâneas para lançamentos, feiras e inaugurações, com registro em foto e vídeo.",
    titulo: "A marca fora da tela, na mão das pessoas.",
    descricao: "Planejamos e executamos ações presenciais para lançamentos, inaugurações, feiras e eventos, com registro em foto e vídeo.",
    intro: "Cuidamos do conceito, da montagem, da equipe e do que acontece depois do evento.",
    itens: [
      { title: "Ativação para empresas", description: "Lançamento, inauguração, feira, evento corporativo e ação promocional, do conceito à desmontagem." },
      { title: "Fotos instantâneas", description: "Foto no estilo Polaroid com a identidade da marca. O público leva para casa e publica por conta própria." },
      { title: "Cenografia", description: "Estandes, lounges e vitrines que transformam a identidade visual em espaço." },
      { title: "Ações promocionais", description: "Distribuição de brinde, degustação e ação de rua com objetivo definido." },
      { title: "Ligação com o digital", description: "QR code, captação de contato e conteúdo publicado durante o evento." },
    ],
    texto: {
      titulo: "O evento acaba, o material continua.",
      paragrafos: [
        "Definimos primeiro o objetivo: ser lembrado, gerar conversa ou captar contato. A experiência é desenhada a partir dele.",
        "Foto e vídeo da ação viram conteúdo para as redes e para a próxima campanha.",
      ],
      pontos: [
        { titulo: "Planejamento", texto: "Conceito, logística, equipe, cronograma e fornecedores." },
        { titulo: "Produção", texto: "Montagem, cenografia e materiais de marca." },
        { titulo: "Registro", texto: "Fotos e vídeos profissionais da ação." },
        { titulo: "Relatório", texto: "O que foi captado de contato, alcance e engajamento." },
      ],
    },
    faq: [
      { question: "O que é uma ativação de marca, na prática?", answer: "É uma experiência presencial planejada, como um lançamento, uma inauguração, uma ação promocional ou um evento, que aproxima o público da marca fora da tela." },
      { question: "Vocês cuidam da execução ou só do planejamento?", answer: "Dos dois: conceito, logística, cenografia, equipe e registro audiovisual do evento." },
      { question: "A ativação gera conteúdo para redes sociais?", answer: "Sim. Toda ativação é documentada com fotos e vídeos profissionais, que viram conteúdo para os canais da marca." },
    ],
    cta: { titulo: "Tem um evento chegando?", descricao: "Conte a data, o lugar e o que a marca precisa ganhar com ele." },
    projetos: [],
  },
  consultoria: {
    caminho: "/consultoria-digital",
    nome: "Consultoria digital",
    metaTitulo: "Consultoria digital para empresas",
    metaDescricao: "Diagnóstico da presença digital, planilhas de gestão, organização de processos e plano de ação com prioridades claras.",
    titulo: "Antes de construir, entender o que falta.",
    descricao: "Nem todo negócio precisa de site novo, sistema novo ou campanha nova. A consultoria mostra o que precisa ser feito, em que ordem e por quê.",
    intro: "Diagnóstico seguido de plano de ação, com a prioridade de investimento definida.",
    itens: [
      { title: "Diagnóstico digital", description: "Auditoria de site, redes, Google Meu Negócio, rastreamento de anúncio e infraestrutura. Você descobre o que funciona e o que está custando venda." },
      { title: "Planilhas e painéis de gestão", description: "Controle financeiro, operacional ou comercial sob medida, para ter clareza de número sem pagar por um sistema caro." },
      { title: "Organização de processos", description: "O caminho entre marketing, venda e operação desenhado para aguentar o crescimento." },
      { title: "Escolha de ferramentas", description: "Orientação sobre o que faz sentido para o estágio atual da empresa, sem contratar tecnologia repetida." },
      { title: "Acompanhamento periódico", description: "Revisão recorrente de indicadores e prioridades." },
    ],
    faq: [
      { question: "A consultoria já vem com venda de site ou sistema embutida?", answer: "Não. Se a conclusão for que sua empresa não precisa de site novo agora, dizemos isso." },
      { question: "Vocês fazem planilhas e painéis de gestão?", answer: "Sim, sob medida para controle financeiro, operacional ou comercial." },
      { question: "A consultoria é pontual ou recorrente?", answer: "Pode ser as duas coisas: um diagnóstico único ou acompanhamento periódico para revisar indicadores e prioridades." },
    ],
    cta: { titulo: "Não sabe por onde começar?", descricao: "Esse é justamente o ponto de partida da consultoria. A primeira conversa é gratuita." },
    projetos: [],
  },
  design: {
    caminho: "/design-grafico",
    nome: "Design gráfico",
    metaTitulo: "Design gráfico para redes, campanhas e impressos",
    metaDescricao: "Posts, banners de campanha, criativos de anúncio e peças impressas dentro da identidade da sua marca, com contexto e objetivo definidos.",
    titulo: "Cada peça com um motivo para existir.",
    descricao: "Criamos posts, banners, criativos de anúncio e peças impressas dentro da identidade da marca, com objetivo definido antes do layout.",
    intro: "Arte avulsa ou volume mensal, sempre no mesmo sistema visual.",
    itens: [
      { title: "Posts e carrosséis", description: "Peças para feed e stories com hierarquia clara e texto que se lê no celular." },
      { title: "Criativos de anúncio", description: "Variações de ângulo e formato para testar na campanha, junto com quem opera a conta." },
      { title: "Banners de site e campanha", description: "Formatos largos para página inicial, promoção e mídia." },
      { title: "Peças para impressão", description: "Arquivo fechado com cor, sangria e acabamento conferidos." },
      { title: "Estampas e produto", description: "Arte aplicada em vestuário e embalagem, como fazemos na operação da Kodara." },
    ],
    faq: [
      { question: "Vocês criam só a arte ou também imprimem?", answer: "Os dois. A arte pode seguir direto para a produção, acompanhada pela nossa equipe até a entrega." },
      { question: "Preciso ter identidade visual pronta?", answer: "Ajuda, mas não é obrigatório. Se a marca ainda não tem um padrão, começamos definindo o básico para as peças ficarem coerentes." },
    ],
    cta: { titulo: "Precisa de arte para quando?", descricao: "Mande o que a peça precisa comunicar, onde ela vai aparecer e o prazo." },
    projetos: ["vista-kodara", "sua-grafica-bh", "mambaia"],
  },
} satisfies Record<string, PaginaServico>;

export type ChaveServico = keyof typeof paginasServico;
