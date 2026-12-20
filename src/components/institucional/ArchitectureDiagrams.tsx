export function UserFlowDiagram() {
  return (
    <figure className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-5 md:p-6">
      <svg
        viewBox="0 0 880 260"
        className="h-auto w-full"
        role="img"
        aria-labelledby="diagram-flow-title diagram-flow-desc"
      >
        <title id="diagram-flow-title">Fluxo do usuário nas rotas atuais</title>
        <desc id="diagram-flow-desc">
          Diagrama mostrando a navegação a partir da rota raiz para /sobre,
          /entrar, /cadastro, /esqueci-senha, /redefinir-senha e página 404.
        </desc>

        <rect x="20" y="96" width="140" height="68" rx="12" fill="#161616" stroke="#ffffff" strokeWidth="1.5" />
        <text x="90" y="126" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">/</text>
        <text x="90" y="146" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Mapa em breve</text>

        <line x1="160" y1="112" x2="230" y2="54" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        <line x1="160" y1="130" x2="230" y2="130" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        <line x1="160" y1="148" x2="230" y2="206" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />

        <rect x="230" y="20" width="175" height="64" rx="12" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <text x="317" y="48" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">/sobre</text>
        <text x="317" y="68" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Área institucional</text>

        <rect x="230" y="98" width="175" height="64" rx="12" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <text x="317" y="126" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">/entrar</text>
        <text x="317" y="146" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Interface de login</text>

        <rect x="230" y="176" width="175" height="64" rx="12" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <text x="317" y="204" fill="#ffffff" fontSize="14" fontWeight="700" textAnchor="middle">/cadastro</text>
        <text x="317" y="224" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Criação de conta</text>

        <line x1="405" y1="130" x2="475" y2="130" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />

        <rect x="475" y="98" width="180" height="64" rx="12" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <text x="565" y="126" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">/esqueci-senha</text>
        <text x="565" y="146" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Anti-enumeração</text>

        <line x1="655" y1="130" x2="690" y2="130" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />

        <rect x="690" y="98" width="170" height="64" rx="12" fill="#111111" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        <text x="775" y="126" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">/redefinir-senha</text>
        <text x="775" y="146" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Token limpo da URL</text>

        <rect x="475" y="182" width="385" height="52" rx="12" fill="#0b0b0b" stroke="rgba(255,255,255,0.28)" strokeDasharray="6 4" strokeWidth="1.2" />
        <text x="667" y="213" fill="rgba(255,255,255,0.78)" fontSize="12" textAnchor="middle">
          Rota inexistente → not-found.tsx (404 com retorno para /)
        </text>
      </svg>
      <figcaption className="mt-3 text-xs text-white/65">
        Figura 1 — Navegação entre as rotas atualmente implementadas no Next.js App Router.
      </figcaption>
    </figure>
  );
}

export function ArchitectureComparisonDiagram() {
  return (
    <figure className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-5 md:p-6">
      <svg
        viewBox="0 0 880 280"
        className="h-auto w-full"
        role="img"
        aria-labelledby="diagram-arch-title diagram-arch-desc"
      >
        <title id="diagram-arch-title">Arquitetura real versus planejada</title>
        <desc id="diagram-arch-desc">
          Comparação entre o front-end já implementado (Next.js, React, Three.js, GSAP,
          Zod e headers HTTP) e a camada planejada de backend (/api/auth/*) e banco de dados.
        </desc>

        <rect x="20" y="24" width="390" height="232" rx="16" fill="#141414" stroke="#ffffff" strokeWidth="1.5" />
        <text x="44" y="56" fill="#ffffff" fontSize="12" fontWeight="700">IMPLEMENTADO HOJE (NAVEGADOR / NEXT.JS)</text>

        <rect x="44" y="76" width="342" height="44" rx="10" fill="#1f1f1f" stroke="rgba(255,255,255,0.28)" />
        <text x="215" y="103" fill="#ffffff" fontSize="12" textAnchor="middle">App Router · React 19 · TypeScript strict</text>

        <rect x="44" y="132" width="342" height="44" rx="10" fill="#1f1f1f" stroke="rgba(255,255,255,0.28)" />
        <text x="215" y="159" fill="#ffffff" fontSize="12" textAnchor="middle">UI · Three.js (MeteorGrid) · GSAP ScrollTrigger</text>

        <rect x="44" y="188" width="342" height="44" rx="10" fill="#1f1f1f" stroke="rgba(255,255,255,0.28)" />
        <text x="215" y="215" fill="#ffffff" fontSize="12" textAnchor="middle">Zod · auth-service.ts · CSP / HSTS / Headers</text>

        <line x1="410" y1="140" x2="470" y2="140" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeDasharray="6 4" />
        <polygon points="468,134 480,140 468,146" fill="rgba(255,255,255,0.7)" />
        <text x="440" y="126" fill="rgba(255,255,255,0.72)" fontSize="10" textAnchor="middle">contrato</text>

        <rect x="480" y="24" width="380" height="232" rx="16" fill="#090909" stroke="rgba(255,255,255,0.4)" strokeDasharray="8 6" strokeWidth="1.5" />
        <text x="504" y="56" fill="rgba(255,255,255,0.82)" fontSize="12" fontWeight="700">PLANEJADO / EM DESENVOLVIMENTO</text>

        <rect x="504" y="76" width="332" height="44" rx="10" fill="#101010" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        <text x="670" y="103" fill="rgba(255,255,255,0.78)" fontSize="12" textAnchor="middle">API /api/auth/* · Sessão HttpOnly · Rate Limit</text>

        <rect x="504" y="132" width="332" height="44" rx="10" fill="#101010" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        <text x="670" y="159" fill="rgba(255,255,255,0.78)" fontSize="12" textAnchor="middle">Banco de dados persistente · Argon2id / bcrypt</text>

        <rect x="504" y="188" width="332" height="44" rx="10" fill="#101010" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        <text x="670" y="215" fill="rgba(255,255,255,0.78)" fontSize="12" textAnchor="middle">Mapa colaborativo · OAuth Google · LGPD</text>
      </svg>
      <figcaption className="mt-3 text-xs text-white/65">
        Figura 2 — Separação transparente entre a camada já implementada no repositório e os módulos planejados.
      </figcaption>
    </figure>
  );
}

export function SecurityCycleDiagram() {
  return (
    <figure className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-5 md:p-6">
      <svg
        viewBox="0 0 880 180"
        className="h-auto w-full"
        role="img"
        aria-labelledby="diagram-sec-title diagram-sec-desc"
      >
        <title id="diagram-sec-title">Ciclo de segurança da autenticação no front-end</title>
        <desc id="diagram-sec-desc">
          Fluxo sequencial de proteção no cliente: validação Zod, envio via postJson com
          timeout de 15 segundos, e sanitização final com getSafeRedirect e limpeza de token na URL.
        </desc>

        <rect x="20" y="42" width="240" height="96" rx="14" fill="#141414" stroke="#ffffff" strokeWidth="1.5" />
        <text x="140" y="76" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">1. VALIDAÇÃO ZOD</text>
        <text x="140" y="98" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Formato, requisitos de senha</text>
        <text x="140" y="114" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">e trava contra duplo envio</text>

        <line x1="260" y1="90" x2="312" y2="90" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" />
        <polygon points="310,84 322,90 310,96" fill="rgba(255,255,255,0.6)" />

        <rect x="322" y="42" width="240" height="96" rx="14" fill="#141414" stroke="#ffffff" strokeWidth="1.5" />
        <text x="442" y="76" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">2. POSTJSON ENDURECIDO</text>
        <text x="442" y="98" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">Valida URL http/https · timeout 15s</text>
        <text x="442" y="114" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">cache: no-store · Retry-After</text>

        <line x1="562" y1="90" x2="614" y2="90" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" />
        <polygon points="612,84 624,90 612,96" fill="rgba(255,255,255,0.6)" />

        <rect x="624" y="42" width="236" height="96" rx="14" fill="#141414" stroke="#ffffff" strokeWidth="1.5" />
        <text x="742" y="76" fill="#ffffff" fontSize="12" fontWeight="700" textAnchor="middle">3. SAÍDA PROTEGIDA</text>
        <text x="742" y="98" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">getSafeRedirect (sem Open Redirect)</text>
        <text x="742" y="114" fill="rgba(255,255,255,0.72)" fontSize="11" textAnchor="middle">e replaceState limpando token</text>
      </svg>
      <figcaption className="mt-3 text-xs text-white/65">
        Figura 3 — Camadas de defesa aplicadas atualmente no cliente antes e depois da chamada de rede.
      </figcaption>
    </figure>
  );
}
