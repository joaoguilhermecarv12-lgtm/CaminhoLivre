export type ChapterNavItem = {
  id: string;
  number: string;
  label: string;
};

export const CHAPTER_NAV_ITEMS: ChapterNavItem[] = [
  { id: "historia", number: "02", label: "História" },
  { id: "problemas", number: "03", label: "Problemas" },
  { id: "mvv", number: "04", label: "Missão e valores" },
  { id: "publico", number: "05", label: "Público-alvo" },
  { id: "plataforma", number: "06", label: "Plataforma" },
  { id: "tutorial", number: "07", label: "Como usar" },
  { id: "funcionalidades", number: "08", label: "Funcionalidades" },
  { id: "dimensoes", number: "09", label: "Dimensões" },
  { id: "arquitetura", number: "10", label: "Arquitetura" },
  { id: "stack", number: "11", label: "Front e Backend" },
  { id: "seguranca", number: "12", label: "Segurança" },
  { id: "tecnologias", number: "13", label: "Tecnologias" },
  { id: "contribuir", number: "14", label: "Contribuir" },
  { id: "roadmap", number: "15", label: "Roadmap" },
  { id: "faq", number: "16", label: "FAQ" },
  { id: "encerramento", number: "17", label: "Encerramento" },
];

export const SCROLL_INTRO_VERBS = [
  "circular.",
  "acessar.",
  "compreender.",
  "participar.",
  "encontrar.",
  "planejar.",
  "enxergar.",
  "ouvir.",
  "orientar-se.",
  "pertencer.",
  "navegar.",
  "colaborar.",
  "transformar.",
  "incluir.",
  "caminhar.",
] as const;

export const PROBLEMS = [
  {
    code: "01",
    title: "Barreiras físicas e arquitetônicas",
    description:
      "Calçadas irregulares, ausência ou inclinação inadequada de rampas, obstáculos móveis, piso tátil interrompido e falta de banheiros acessíveis comprometem o deslocamento cotidiano com segurança e autonomia.",
  },
  {
    code: "02",
    title: "Barreiras comunicacionais",
    description:
      "Falta de sinalização clara, ausência de alto contraste, carência de recursos em Libras, legendas ou audiodescrição dificultam a compreensão de ambientes, avisos e serviços públicos ou privados.",
  },
  {
    code: "03",
    title: "Barreiras atitudinais",
    description:
      "Desinformação, preconceito e a visão equivocada de que acessibilidade é um favor — e não um direito garantido por lei — afastam pessoas com deficiência da participação plena na cidade.",
  },
  {
    code: "04",
    title: "Barreiras digitais",
    description:
      "Interfaces sem semântica HTML, baixo contraste de cores, navegação quebrada por teclado, formulários sem rótulos acessíveis e animações excessivas excluem usuários de leitores de tela e tecnologias assistivas.",
  },
] as const;

export const MVV_ITEMS = [
  {
    title: "Missão",
    description:
      "Construir uma base digital acessível, transparente e tecnicamente responsável que evolua em direção a um mapa colaborativo de acessibilidade urbana, apoiando o direito de ir e vir com autonomia.",
  },
  {
    title: "Visão",
    description:
      "Tornar a informação sobre condições reais de acessibilidade mais clara, confiável e acessível à população, unindo design editorial rigoroso, engenharia de software segura e participação comunitária.",
  },
  {
    title: "Valores",
    points: [
      "Acessibilidade como requisito estrutural, nunca complemento.",
      "Honestidade técnica sobre o que já existe e o que está planejado.",
      "Privacidade e segurança desde a concepção da interface.",
      "Simplicidade visual, alto contraste e leitura confortável.",
      "Escuta ativa de diferentes corpos, ritmos e formas de perceber a cidade.",
    ],
  },
] as const;

export const AUDIENCE_GROUPS = [
  {
    title: "Pessoas com deficiência física ou mobilidade reduzida",
    description:
      "Usuários de cadeira de rodas, andadores, muletas, próteses ou pessoas com dificuldade temporária de locomoção que precisam de rotas previsíveis, rampas e superfícies seguras.",
  },
  {
    title: "Pessoas com deficiência visual",
    description:
      "Pessoas cegas ou com baixa visão que utilizam leitores de tela, ampliação de fonte, alto contraste, piso tátil e orientação espacial clara para navegar no digital e no espaço físico.",
  },
  {
    title: "Pessoas com deficiência auditiva",
    description:
      "Pessoas surdas ou com deficiência auditiva que dependem de informação visual objetiva, legendas, sinalização luminosa/textual e comunicação acessível em Libras.",
  },
  {
    title: "Pessoas com deficiência cognitiva e neurodivergentes",
    description:
      "Usuários que se beneficiam de linguagem direta, hierarquia visual previsível, pouco ruído sensorial, controle de movimento e fluxos sem surpresas.",
  },
  {
    title: "Pessoas idosas",
    description:
      "Cidadãos que valorizam tipografia legível, contraste firme, alvos de toque confortáveis e instruções claras tanto em telas móveis quanto em computadores.",
  },
  {
    title: "Acompanhantes, famílias e cuidadores",
    description:
      "Quem apoia o deslocamento de terceiros, empurra carrinhos de bebê ou busca planejar trajetos urbanos com mais previsibilidade e menos imprevistos.",
  },
] as const;

export const PLATFORM_STATUS = {
  implemented: [
    "Página inicial temporária (/) com aviso claro de \"MAPA EM BREVE\" e atalhos rápidos.",
    "Área institucional completa (/sobre) com abertura animada por scroll em português e 17 capítulos.",
    "Interfaces completas de autenticação: /entrar, /cadastro, /esqueci-senha e /redefinir-senha.",
    "Validação de formulários no cliente com Zod, mensagens claras e modo demonstração restrito a NODE_ENV === \"development\".",
    "Proteções de front-end: getSafeRedirect contra Open Redirect, limpeza imediata de token na URL, proteção contra duplo envio e suporte a Retry-After.",
    "Cliente HTTP endurecido (src/lib/auth/auth-service.ts) com validação de protocolo, AbortController (timeout de 15s) e cache: \"no-store\".",
    "Cabeçalhos HTTP de segurança configurados em next.config.ts (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy e Permissions-Policy).",
    "Página 404 personalizada (not-found.tsx) e background 3D monocromático interativo (MeteorGrid) com suporte a prefers-reduced-motion.",
  ],
  planned: [
    "Mapa colaborativo de acessibilidade urbana (rotas, pontos acessíveis e relatos da comunidade).",
    "Backend real e implementação das rotas /api/auth/* (login, cadastro, reenvio de verificação, esqueci e redefinir senha).",
    "Banco de dados persistente, sessão via cookies HttpOnly/Secure/SameSite e hash de senha seguro no servidor.",
    "Autenticação social OAuth Google em produção.",
    "Páginas definitivas de Termos de Uso (/termos) e Política de Privacidade (/privacidade) — hoje nulas em src/lib/legal.ts.",
    "Suíte automatizada de testes E2E, verificação automatizada de contraste e auditoria contínua de acessibilidade.",
  ],
} as const;

export const TUTORIAL_STEPS = [
  {
    step: "Passo 01",
    route: "/",
    title: "Comece pela página inicial",
    description:
      "Na raiz do projeto, você visualiza o aviso temporário \"MAPA EM BREVE\" e encontra três caminhos: Entrar, Criar conta e Conheça o Caminho Livre.",
  },
  {
    step: "Passo 02",
    route: "/sobre",
    title: "Explore a área institucional",
    description:
      "Role pela abertura cinematográfica em português ou use o botão \"Pular introdução\" e o menu superior de âncoras para ir direto a qualquer capítulo.",
  },
  {
    step: "Passo 03",
    route: "/entrar",
    title: "Teste a interface de login",
    description:
      "O formulário valida e-mail e senha em tempo real no cliente com Zod. Sem backend ativo em produção, o envio retorna erro de conexão controlado; em desenvolvimento com NEXT_PUBLIC_AUTH_DEMO=true, o modo demonstração simula cenários.",
  },
  {
    step: "Passo 04",
    route: "/cadastro",
    title: "Conheça o fluxo de criação de conta",
    description:
      "Inclui nome, e-mail, senha com checklist visual de requisitos, confirmação de senha e aceite obrigatório dos termos (ainda sem links finais publicados).",
  },
  {
    step: "Passo 05",
    route: "/esqueci-senha",
    title: "Solicite recuperação de senha",
    description:
      "Demonstra o padrão de anti-enumeração: a interface exibe uma confirmação genérica sem revelar se o e-mail existe na base.",
  },
  {
    step: "Passo 06",
    route: "/redefinir-senha",
    title: "Observe a proteção do token na URL",
    description:
      "Ao abrir a rota com ?token= ou #token=, o componente lê o valor em memória e remove o token da barra de endereço via history.replaceState.",
  },
] as const;

export type FeatureDetail = {
  id: string;
  title: string;
  route: string;
  status: "Implementado (Front-end)" | "Implementado (Interface + Contrato)";
  objective: string;
  problemSolved: string;
  audience: string;
  howToAccess: string;
  steps: string[];
  afterInteraction: string;
  processing: string;
  technologies: string;
  limitations: string;
};

export const REAL_FEATURES: FeatureDetail[] = [
  {
    id: "home",
    title: "Tela Inicial e Acesso Rápido",
    route: "/",
    status: "Implementado (Front-end)",
    objective:
      "Apresentar o Caminho Livre e direcionar o visitante para os fluxos disponíveis sem criar loops de redirecionamento.",
    problemSolved:
      "Evita que a rota raiz fique quebrada ou redirecione indefinidamente para o login enquanto o mapa urbano não é lançado.",
    audience: "Qualquer visitante que chegue à aplicação pela primeira vez.",
    howToAccess: "Acesso direto pela rota raiz /.",
    steps: [
      "Carregue / em qualquer navegador moderno.",
      "Leia o aviso transparente \"MAPA EM BREVE\".",
      "Escolha entre Entrar, Criar conta ou Conheça o Caminho Livre.",
    ],
    afterInteraction:
      "O usuário é direcionado via navegação Next.js App Router para /entrar, /cadastro ou /sobre.",
    processing:
      "Renderizada no servidor como Server Component com metadados próprios e botões Liquid Metal / Outline.",
    technologies: "Next.js 15 App Router, React 19, LiquidMetalButton, AuthShell, AuthBackdrop.",
    limitations:
      "Ainda não exibe o mapa colaborativo nem dados geográficos reais.",
  },
  {
    id: "login",
    title: "Login",
    route: "/entrar",
    status: "Implementado (Interface + Contrato)",
    objective:
      "Permitir que o usuário acesse sua conta com validação imediata, feedback acessível e redirecionamento seguro.",
    problemSolved:
      "Reduz erros de preenchimento, protege contra redirecionamento malicioso e trata estados de erro, verificação pendente e limite de requisições.",
    audience: "Pessoas que já possuem conta (quando o backend estiver ativo) ou avaliadores da interface.",
    howToAccess: "Botão \"Entrar\" na página inicial ou URL direta /entrar.",
    steps: [
      "Informe e-mail e senha.",
      "Use o botão de alternar visibilidade da senha, se desejar.",
      "Clique em \"Entrar\" para disparar a validação e a chamada de autenticação.",
    ],
    afterInteraction:
      "Exibe erro inline ou alerta acessível; em modo demonstração de desenvolvimento ou com API real respondendo sucesso, redireciona usando getSafeRedirect.",
    processing:
      "Validação local via Zod. Envio via postJson para POST /api/auth/login com timeout de 15s, credentials: \"include\" e cache: \"no-store\".",
    technologies: "React 19, Zod, auth-service.ts, safe-redirect.ts, lucide-react.",
    limitations:
      "Sem backend /api/auth/login conectado em produção; OAuth Google depende de configuração futura do servidor.",
  },
  {
    id: "register",
    title: "Cadastro",
    route: "/cadastro",
    status: "Implementado (Interface + Contrato)",
    objective:
      "Oferecer um fluxo claro e acessível para criação de nova conta com requisitos de senha transparentes.",
    problemSolved:
      "Previne senhas fracas e erros comuns de digitação antes mesmo da requisição ao servidor.",
    audience: "Novos usuários que desejam criar conta na plataforma.",
    howToAccess: "Botão \"Criar conta\" na página inicial, link em /entrar ou URL direta /cadastro.",
    steps: [
      "Preencha nome completo e e-mail.",
      "Digite uma senha acompanhando o checklist em tempo real.",
      "Confirme a senha e marque o aceite dos termos.",
      "Envie o formulário.",
    ],
    afterInteraction:
      "Apresenta o estado de confirmação de e-mail necessário (verification_required) ou autentica diretamente se a API retornar authenticated.",
    processing:
      "Validação no cliente com Zod e chamada POST /api/auth/register (ou simulação controlada apenas em desenvolvimento).",
    technologies: "React 19, Zod, fields.tsx, auth-service.ts.",
    limitations:
      "Não grava usuários em banco de dados ainda; links de Termos e Privacidade aguardam publicação em src/lib/legal.ts.",
  },
  {
    id: "forgot",
    title: "Recuperação de Senha",
    route: "/esqueci-senha",
    status: "Implementado (Interface + Contrato)",
    objective:
      "Permitir solicitar um link de redefinição de senha sem expor se um e-mail está ou não cadastrado.",
    problemSolved:
      "Apoia o usuário que esqueceu o acesso enquanto aplica boas práticas de anti-enumeração de contas.",
    audience: "Usuários que perderam acesso à senha.",
    howToAccess: "Link \"Esqueci minha senha\" em /entrar ou URL direta /esqueci-senha.",
    steps: [
      "Informe o e-mail da conta.",
      "Envie a solicitação.",
      "Aguarde a tela de confirmação neutra.",
    ],
    afterInteraction:
      "Mostra orientação genérica para conferir a caixa de entrada e respeita eventual cabeçalho Retry-After.",
    processing:
      "Validação de formato com Zod e chamada POST /api/auth/forgot-password com timeout de 15s.",
    technologies: "React 19, Zod, auth-service.ts.",
    limitations:
      "O envio real de e-mail depende de serviço transacional e backend ainda não implementados.",
  },
  {
    id: "reset",
    title: "Redefinição de Senha",
    route: "/redefinir-senha",
    status: "Implementado (Interface + Contrato)",
    objective:
      "Validar a nova senha a partir de um token recebido por link, minimizando sua exposição no navegador.",
    problemSolved:
      "Evita que o token permaneça visível na barra de endereço, histórico do navegador ou cabeçalho Referer.",
    audience: "Usuários que acessam um link de redefinição de senha.",
    howToAccess: "URL direta /redefinir-senha (aceita ?token=... ou #token=...).",
    steps: [
      "Abra a rota com o token no link.",
      "Observe que a URL é limpa imediatamente após a leitura em memória.",
      "Defina e confirme a nova senha.",
    ],
    afterInteraction:
      "Exibe estado de sucesso com atalho para login ou estado de token inválido/expirado.",
    processing:
      "Captura o token no cliente, executa window.history.replaceState para limpar a barra e envia POST /api/auth/reset-password.",
    technologies: "React 19, Zod, History API, auth-service.ts.",
    limitations:
      "A validação criptográfica, uso único e expiração do token deverão ser implementados no servidor.",
  },
  {
    id: "not-found",
    title: "Página 404 Personalizada",
    route: "Qualquer rota inexistente",
    status: "Implementado (Front-end)",
    objective:
      "Oferecer uma saída elegante e clara quando o usuário acessa um endereço que não existe.",
    problemSolved:
      "Evita páginas genéricas sem contexto e reduz frustração de navegação.",
    audience: "Qualquer visitante que digite ou siga um link quebrado.",
    howToAccess: "Acessando uma rota inexistente, como /pagina-inexistente.",
    steps: [
      "Navegue para uma URL não cadastrada.",
      "Leia a mensagem de rota não encontrada.",
      "Use a ação de retorno para voltar ao início.",
    ],
    afterInteraction:
      "O usuário retorna em segurança para a página inicial (/).",
    processing:
      "Renderizada automaticamente pelo mecanismo not-found.tsx do Next.js App Router.",
    technologies: "Next.js 15, React 19, not-found-2.tsx.",
    limitations:
      "Não possui busca interna de rotas ou registro de erros 404 em servidor.",
  },
  {
    id: "meteor-grid",
    title: "Background 3D Interativo (MeteorGrid)",
    route: "Componente reutilizável",
    status: "Implementado (Front-end)",
    objective:
      "Compor a identidade visual monocromática e atmosférica do Caminho Livre sem prejudicar a legibilidade.",
    problemSolved:
      "Entrega presença visual sofisticada mantendo contraste, desempenho e respeito a quem prefere menos movimento.",
    audience: "Todos os visitantes em dispositivos compatíveis com WebGL.",
    howToAccess: "Ativo nas telas com AuthBackdrop e atrás de camada escura na rota /sobre.",
    steps: [
      "Abra /, /sobre ou qualquer rota de autenticação.",
      "Movimente o cursor para perceber parallax sutil (quando movimento não está reduzido).",
      "Em áreas vazias, um clique dispara um pulso visual discreto.",
    ],
    afterInteraction:
      "Reage suavemente ao ponteiro e pausa automaticamente quando fora de tela ou com prefers-reduced-motion ativo.",
    processing:
      "Renderização WebGL client-side com Three.js, shaders personalizados e pós-processamento bloom/vinheta.",
    technologies: "Three.js, WebGL, Shaders GLSL, EffectComposer, React 19.",
    limitations:
      "Dispositivos sem WebGL ou com economia de energia severa dependem do fundo estático escuro #030303.",
  },
];

export const ACCESSIBILITY_DIMENSIONS = [
  {
    title: "Acessibilidade Física",
    focus: "Espaço urbano e mobilidade",
    description:
      "Rampas, calçadas contínuas, largura livre de passagem, vagas reservadas, assentos e banheiros adaptados. No Caminho Livre, é o núcleo do futuro mapa colaborativo.",
  },
  {
    title: "Acessibilidade Visual",
    focus: "Baixa visão e cegueira",
    description:
      "Contraste mínimo de 4.5:1 para texto normal, piso tátil, tipografia de alta legibilidade (Atkinson Hyperlegible), suporte a ampliação e marcação semântica para leitores de tela.",
  },
  {
    title: "Acessibilidade Auditiva",
    focus: "Surdez e deficiência auditiva",
    description:
      "Informação prioritariamente visual e textual, sem dependência de alertas exclusivamente sonoros, e planejamento futuro para integração de conteúdos em Libras e legendas.",
  },
  {
    title: "Acessibilidade Cognitiva",
    focus: "Clareza e previsibilidade",
    description:
      "Linguagem direta, hierarquia consistente de títulos, blocos curtos com bastante respiro visual, ausência de sobrecarga cromática e opção de pular a introdução animada.",
  },
  {
    title: "Acessibilidade Digital",
    focus: "Normas WCAG 2.2 AA",
    description:
      "Navegação integral por teclado, skip link, foco visível (outline 3px branco), alvos de toque de pelo menos 44×44px, atributos ARIA corretos e respeito a prefers-reduced-motion.",
  },
] as const;

export const TECH_CATEGORIES = [
  {
    category: "Core",
    items: [
      { name: "Next.js 15 (App Router)", role: "Roteamento, Server Components e cabeçalhos HTTP de segurança." },
      { name: "React 19", role: "Biblioteca de interface e gerenciamento de estado local." },
      { name: "TypeScript (strict: true)", role: "Tipagem estática rigorosa em todo o projeto." },
    ],
  },
  {
    category: "UI & Tipografia",
    items: [
      { name: "Tailwind CSS v4", role: "Estilização utilitária e responsiva de alta precisão." },
      { name: "shadcn/ui (new-york)", role: "Base de componentes acessíveis e padronização visual." },
      { name: "lucide-react", role: "Ícones vetoriais limpos e consistentes." },
      { name: "Plus Jakarta Sans / Atkinson Hyperlegible / Space Mono", role: "Títulos, leitura confortável e metadados técnicos." },
    ],
  },
  {
    category: "3D & Animação",
    items: [
      { name: "Three.js", role: "Background 3D interativo monocromático (MeteorGrid)." },
      { name: "GSAP + ScrollTrigger", role: "Abertura cinematográfica controlada por scroll em /sobre." },
    ],
  },
  {
    category: "Validação & Segurança",
    items: [
      { name: "Zod", role: "Validação de esquemas e mensagens de erro nos formulários." },
      { name: "CSP / HSTS / Headers HTTP", role: "Camada defensiva configurada em next.config.ts." },
      { name: "getSafeRedirect & AbortController", role: "Prevenção de Open Redirect e timeout de 15s em chamadas de API." },
    ],
  },
] as const;

export const CONTRIBUTION_AREAS = [
  {
    title: "Engenharia e Código",
    description:
      "Evolução do front-end Next.js/TypeScript, implementação futura das rotas /api/auth/*, testes automatizados e manutenção de boas práticas de segurança.",
  },
  {
    title: "Acessibilidade e Testes Reais",
    description:
      "Validação com leitores de tela (NVDA, VoiceOver, TalkBack), navegação exclusiva por teclado, avaliação de contraste e testes com usuários reais.",
  },
  {
    title: "UX/UI Editorial",
    description:
      "Aprimoramento da leitura, fluxos de cadastro de locais acessíveis, ícones inclusivos e prototipação do futuro mapa colaborativo.",
  },
  {
    title: "Documentação e Conteúdo",
    description:
      "Escrita em linguagem simples, curadoria de referências legais e técnicas, tradução/revisão textual e produção de descrições alternativas para fotos reais.",
  },
] as const;

export const ROADMAP_ITEMS = [
  {
    phase: "Fase 1 — Atual",
    status: "Implementado",
    title: "Fundação visual, segurança HTTP e fluxos de interface",
    description:
      "Página inicial temporária, área institucional /sobre, interfaces de autenticação com validação Zod, 404 customizada, background 3D MeteorGrid e headers de segurança.",
  },
  {
    phase: "Fase 2 — Planejado",
    status: "Planejado",
    title: "Backend real e autenticação persistente",
    description:
      "Implementação de /api/auth/*, banco de dados relacional ou documental, hash Argon2id/bcrypt, cookies HttpOnly/Secure/SameSite, rate limiting e tokens de uso único.",
  },
  {
    phase: "Fase 3 — Planejado",
    status: "Planejado",
    title: "Mapa colaborativo de acessibilidade urbana",
    description:
      "Consulta e registro comunitário de rampas, piso tátil, calçadas acessíveis, obstáculos temporários e pontos de apoio com moderação e histórico.",
  },
  {
    phase: "Fase 4 — Planejado",
    status: "Planejado",
    title: "OAuth Google, documentos legais e testes E2E",
    description:
      "Ativação segura do login com Google em produção, publicação de /termos e /privacidade (LGPD) e automação de testes de fluxo e acessibilidade.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "faq-mapa",
    question: "O mapa colaborativo de acessibilidade já está funcionando?",
    answer:
      "Ainda não. O mapa colaborativo está em fase de planejamento e desenvolvimento. Hoje a página inicial exibe o aviso \"MAPA EM BREVE\" e a plataforma conta com as interfaces de autenticação, a página 404, o fundo 3D MeteorGrid e esta área institucional.",
  },
  {
    id: "faq-conta",
    question: "Consigo criar uma conta real e fazer login hoje?",
    answer:
      "Não em produção. As telas /entrar, /cadastro, /esqueci-senha e /redefinir-senha estão completas no front-end e já seguem o contrato /api/auth/*, mas o backend e o banco de dados ainda não foram implementados. Em ambiente de desenvolvimento com NEXT_PUBLIC_AUTH_DEMO=true é possível simular os cenários.",
  },
  {
    id: "faq-movimento",
    question: "As animações do site respeitam quem sente desconforto com movimento?",
    answer:
      "Sim. Tanto o ScrollIntro quanto o fundo 3D MeteorGrid verificam a preferência do sistema (prefers-reduced-motion: reduce). Quando ativada, os verbos da introdução aparecem imediatamente legíveis em branco e os efeitos de movimento são desativados. Também há um botão \"Pular introdução\".",
  },
  {
    id: "faq-seguranca",
    question: "Quais medidas de segurança já estão ativas no código atual?",
    answer:
      "No front-end e na configuração HTTP já existem Content-Security-Policy, HSTS, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, validação Zod, proteção contra Open Redirect (getSafeRedirect), limpeza de token na URL, timeout de 15s (AbortController) e prevenção contra duplo envio.",
  },
  {
    id: "faq-fotos",
    question: "Por que existem molduras editoriais reservadas em vez de fotos reais?",
    answer:
      "Para não inventar imagens, créditos ou pessoas fictícias e manter o Content-Security-Policy estrito (img-src 'self' data: blob:). As molduras estão prontas para receber fotografias reais e devidamente licenciadas em public/images/institucional/.",
  },
  {
    id: "faq-lgpd",
    question: "Onde encontro os Termos de Uso e a Política de Privacidade?",
    answer:
      "As páginas definitivas de /termos e /privacidade ainda estão planejadas. No código atual, o arquivo src/lib/legal.ts mantém essas URLs explicitamente como null até que o conteúdo jurídico final seja publicado.",
  },
] as const;

export const OFFICIAL_REFERENCES = [
  {
    name: "Lei Brasileira de Inclusão (LBI) — Lei nº 13.146/2015",
    source: "Presidência da República (2015)",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
  },
  {
    name: "Web Content Accessibility Guidelines (WCAG) 2.2",
    source: "W3C (2023)",
    url: "https://www.w3.org/TR/WCAG22/",
  },
  {
    name: "IBGE — Pessoas com deficiência",
    source: "Instituto Brasileiro de Geografia e Estatística",
    url: "https://www.ibge.gov.br/",
  },
  {
    name: "OMS — Relatório Mundial sobre Equidade em Saúde para Pessoas com Deficiência",
    source: "Organização Mundial da Saúde",
    url: "https://www.who.int/",
  },
] as const;

export const PHOTO_SLOTS = [
  {
    id: "mobilidade-urbana",
    filename: "mobilidade-urbana.jpg",
    title: "Mobilidade urbana",
    caption: "Calçada contínua com rampa rebaixada em travessia de pedestres.",
    alt: "Espaço reservado para fotografia real de mobilidade urbana acessível com rampa rebaixada.",
    aspect: "aspect-[16/10]",
  },
  {
    id: "piso-tatil",
    filename: "piso-tatil.jpg",
    title: "Piso tátil",
    caption: "Sinalização podotátil direcional e de alerta em espaço público.",
    alt: "Espaço reservado para fotografia real de piso tátil direcional e de alerta.",
    aspect: "aspect-[4/3]",
  },
  {
    id: "libras",
    filename: "libras.jpg",
    title: "Comunicação em Libras",
    caption: "Atendimento e informação visual acessíveis para a comunidade surda.",
    alt: "Espaço reservado para fotografia real sobre comunicação em Libras.",
    aspect: "aspect-[4/3]",
  },
  {
    id: "tecnologia-assistiva",
    filename: "tecnologia-assistiva.jpg",
    title: "Tecnologia assistiva",
    caption: "Uso de dispositivos e leitores de tela no cotidiano digital.",
    alt: "Espaço reservado para fotografia real de pessoa utilizando tecnologia assistiva.",
    aspect: "aspect-[16/10]",
  },
  {
    id: "acessibilidade-digital",
    filename: "acessibilidade-digital.jpg",
    title: "Acessibilidade digital",
    caption: "Navegação por teclado e alto contraste em interfaces web.",
    alt: "Espaço reservado para fotografia real de navegação acessível em computador.",
    aspect: "aspect-[16/10]",
  },
] as const;
