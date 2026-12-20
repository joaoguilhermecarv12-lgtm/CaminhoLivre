import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Clock, Github, ShieldCheck } from "lucide-react";
import { MeteorGrid } from "@/components/ui/meteor-grid-background";
import { ScrollIntro } from "@/components/institucional/ScrollIntro";
import BlackHole from "@/components/ui/optimized-black-hole";
import styles from "./sobre.module.css";
import { InstitutionalNav } from "@/components/institucional/InstitutionalNav";
import {
  ArchitectureComparisonDiagram,
  SecurityCycleDiagram,
  UserFlowDiagram,
} from "@/components/institucional/ArchitectureDiagrams";
import { InstitutionalFaq } from "@/components/institucional/InstitutionalFaq";
import {
  ACCESSIBILITY_DIMENSIONS,
  AUDIENCE_GROUPS,
  CONTRIBUTION_AREAS,
  MVV_ITEMS,
  OFFICIAL_REFERENCES,
  PHOTO_SLOTS,
  PLATFORM_STATUS,
  PROBLEMS,
  REAL_FEATURES,
  ROADMAP_ITEMS,
  TECH_CATEGORIES,
  TUTORIAL_STEPS,
} from "@/components/institucional/data";

export const metadata: Metadata = {
  title: "Conheça o Caminho Livre",
  description:
    "Área institucional do Caminho Livre: propósito, acessibilidade urbana e digital, arquitetura técnica, segurança e o que já está implementado versus planejado.",
};

function ChapterHeader({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p
        className="mb-3 text-[11px] uppercase tracking-[0.24em] text-white/65"
        style={{ fontFamily: "var(--font-space-mono), monospace" }}
      >
        {number} · {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-white/72 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function SobrePage() {
  return (
    <div className={`institutional-page relative min-h-screen w-full overflow-x-clip bg-[#030303] text-white select-text ${styles.page}`}>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-full focus:bg-white focus:px-5 focus:text-sm focus:font-bold focus:text-black focus:outline focus:outline-[3px] focus:outline-offset-2 focus:outline-white"
      >
        Pular para o conteúdo principal
      </a>

      <MeteorGrid
        className="fixed inset-0 z-0"
        backgroundColor="#030303"
        blockColor="#2a2a2a"
        glowColor="#707070"
        scanColor="#d0d0d0"
        meteorColor="#e8e8e8"
        shardColor="#cccccc"
        wallGlow={0.2}
        bloom={0.25}
        vignette={0.65}
      />

      <InstitutionalNav />

      <main id="conteudo-principal" className="relative z-10">
        {/* Capítulo 1 — Abertura cinematográfica */}
        <ScrollIntro />

        {/* Camada escura semitransparente para leitura confortável (Capítulos 2 a 17) */}
        <div
          className={styles.chapters}
        >
          {/* Capítulo 2 — História, propósito e identidade */}
          <section
            id="historia"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="02"
                eyebrow="Identidade"
                title="História, propósito e identidade"
                description="Acessibilidade não é um acabamento opcional de um projeto urbano ou digital: é a infraestrutura mínima que permite que pessoas diferentes ocupem a cidade com dignidade e autonomia."
              />

              <div className="grid gap-10 md:grid-cols-12">
                <div className="space-y-5 text-base leading-relaxed text-white/75 md:col-span-7">
                  <p>
                    O <strong className="text-white">Caminho Livre</strong> nasce
                    da convicção de que a falta de informação confiável sobre
                    acessibilidade também é uma barreira. Antes mesmo de sair de
                    casa, muitas pessoas precisam saber se uma calçada é
                    contínua, se há rampa funcional ou se um espaço oferece
                    sinalização adequada.
                  </p>
                  <p>
                    Hoje o projeto está em construção responsável: começamos
                    pela fundação de interface, acessibilidade digital (WCAG 2.2
                    AA), segurança HTTP no cliente e arquitetura modular em
                    Next.js, preparando o terreno para o futuro mapa
                    colaborativo e backend real.
                  </p>
                </div>

                <aside className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6 md:col-span-5">
                  <p
                    className="mb-3 text-[11px] uppercase tracking-[0.2em] text-white/65"
                    style={{ fontFamily: "var(--font-space-mono), monospace" }}
                  >
                    Princípio editorial
                  </p>
                  <p className="text-sm leading-relaxed text-white/80">
                    Nenhuma métrica fictícia, depoimento inventado ou promessa
                    de recurso já ativo sem estar implementado. Cada seção desta
                    página distingue claramente o que existe no código do que
                    ainda está planejado.
                  </p>
                </aside>
              </div>
            </div>
          </section>

          {/* Capítulo 3 — Problemas de acessibilidade */}
          <section
            id="problemas"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="03"
                eyebrow="Diagnóstico"
                title="Problemas de acessibilidade que o projeto enfrenta"
                description="As barreiras não acontecem isoladamente. No cotidiano urbano e digital, elas se somam e restringem autonomia, participação social e segurança."
              />

              <div className="grid gap-5 md:grid-cols-2">
                {PROBLEMS.map((problem) => (
                  <article
                    key={problem.code}
                    className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6"
                  >
                    <p
                      className="mb-3 text-xs text-white/55"
                      style={{ fontFamily: "var(--font-space-mono), monospace" }}
                    >
                      Barreira {problem.code}
                    </p>
                    <h3 className="text-xl font-bold text-white">
                      {problem.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/72 md:text-base">
                      {problem.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 4 — Missão, visão e valores */}
          <section
            id="mvv"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="04"
                eyebrow="Diretrizes"
                title="Missão, visão e valores"
              />

              <div className="grid gap-5 md:grid-cols-3">
                {MVV_ITEMS.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-[#111111]/90 p-6"
                  >
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    {"description" in item ? (
                      <p className="mt-4 text-sm leading-relaxed text-white/72 md:text-base">
                        {item.description}
                      </p>
                    ) : (
                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/75">
                        {item.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              size={15}
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-white/80"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 5 — Público-alvo */}
          <section
            id="publico"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="05"
                eyebrow="Pessoas"
                title="Público-alvo e diferentes necessidades"
                description="O projeto é pensado para contemplar necessidades diversas de locomoção, percepção sensorial, compreensão e apoio no cotidiano."
              />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {AUDIENCE_GROUPS.map((group) => (
                  <article
                    key={group.title}
                    className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6"
                  >
                    <h3 className="text-lg font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/72">
                      {group.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Molduras editoriais reservadas para fotografias reais */}
              <div className="mt-14">
                <p
                  className="mb-4 text-[11px] uppercase tracking-[0.22em] text-white/65"
                  style={{ fontFamily: "var(--font-space-mono), monospace" }}
                >
                  Acervo visual reservado · public/images/institucional/
                </p>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {PHOTO_SLOTS.map((slot) => (
                    <figure
                      key={slot.id}
                      className="overflow-hidden rounded-2xl border border-dashed border-white/22 bg-[#0b0b0b]/90"
                    >
                      <div
                        className={`flex ${slot.aspect} w-full flex-col items-center justify-center border-b border-white/10 bg-[#141414] px-6 text-center`}
                        role="img"
                        aria-label={slot.alt}
                      >
                        <p
                          className="text-[11px] uppercase tracking-[0.18em] text-white/60"
                          style={{ fontFamily: "var(--font-space-mono), monospace" }}
                        >
                          Espaço reservado
                        </p>
                        <p className="mt-2 text-sm font-bold text-white">
                          {slot.title}
                        </p>
                        <p className="mt-1 text-xs text-white/55">
                          public/images/institucional/{slot.filename}
                        </p>
                      </div>
                      <figcaption className="p-4 text-xs leading-relaxed text-white/70">
                        {slot.caption} <span className="text-white/50">(Aguardando foto real e crédito.)</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Capítulo 6 — Conhecendo a plataforma */}
          <section
            id="plataforma"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="06"
                eyebrow="Estado real"
                title="Conhecendo a plataforma"
                description="Transparência sobre o que já funciona hoje no front-end e o que ainda está planejado para as próximas etapas."
              />

              <div className="grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-white/25 bg-[#121212]/90 p-6 md:p-7">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold text-white">
                    <Check size={14} aria-hidden="true" />
                    Implementado (Front-end)
                  </div>
                  <ul className="space-y-3 text-sm leading-relaxed text-white/80">
                    {PLATFORM_STATUS.implemented.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-2xl border border-dashed border-white/25 bg-[#0c0c0c]/90 p-6 md:p-7">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-bold text-white/85">
                    <Clock size={14} aria-hidden="true" />
                    Planejado / Em desenvolvimento
                  </div>
                  <ul className="space-y-3 text-sm leading-relaxed text-white/72">
                    {PLATFORM_STATUS.planned.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-white/60" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* Capítulo 7 — Tutorial visual */}
          <section
            id="tutorial"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="07"
                eyebrow="Guia rápido"
                title="Tutorial de utilização"
                description="Passo a passo para navegar pelas rotas disponíveis hoje na aplicação."
              />

              <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {TUTORIAL_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] uppercase tracking-[0.2em] text-white/60"
                        style={{ fontFamily: "var(--font-space-mono), monospace" }}
                      >
                        {item.step}
                      </span>
                      <code className="rounded bg-white/8 px-2 py-0.5 text-xs text-white/85">
                        {item.route}
                      </code>
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-10">
                <UserFlowDiagram />
              </div>
            </div>
          </section>

          {/* Capítulo 8 — Funcionalidades reais */}
          <section
            id="funcionalidades"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="08"
                eyebrow="Documentação técnica"
                title="Explicação detalhada das funcionalidades reais"
                description="Cada item abaixo existe no código-fonte atual. Não há recursos fictícios listados como concluídos."
              />

              <div className="space-y-6">
                {REAL_FEATURES.map((feature) => (
                  <article
                    key={feature.id}
                    className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6 md:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                      <div>
                        <h3 className="text-xl font-extrabold text-white md:text-2xl">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-xs text-white/65">
                          Rota / Escopo: <code className="text-white/90">{feature.route}</code>
                        </p>
                      </div>
                      <span className="inline-flex items-center rounded-full border border-white/25 bg-white/8 px-3 py-1 text-xs font-bold text-white">
                        {feature.status}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3 text-sm leading-relaxed">
                      <div>
                        <h4 className="font-bold text-white">Objetivo</h4>
                        <p className="mt-1.5 text-white/72">{feature.objective}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Problema que resolve</h4>
                        <p className="mt-1.5 text-white/72">{feature.problemSolved}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Quem pode usar</h4>
                        <p className="mt-1.5 text-white/72">{feature.audience}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Como acessar</h4>
                        <p className="mt-1.5 text-white/72">{feature.howToAccess}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Passo a passo</h4>
                        <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-white/72">
                          {feature.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Após a interação</h4>
                        <p className="mt-1.5 text-white/72">{feature.afterInteraction}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Processamento</h4>
                        <p className="mt-1.5 text-white/72">{feature.processing}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Tecnologias envolvidas</h4>
                        <p className="mt-1.5 text-white/72">{feature.technologies}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Limitações atuais</h4>
                        <p className="mt-1.5 text-white/72">{feature.limitations}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 9 — Dimensões da acessibilidade */}
          <section
            id="dimensoes"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="09"
                eyebrow="5 dimensões"
                title="Acessibilidade física, visual, auditiva, cognitiva e digital"
              />

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {ACCESSIBILITY_DIMENSIONS.map((dim) => (
                  <article
                    key={dim.title}
                    className="rounded-2xl border border-white/12 bg-[#111111]/90 p-6"
                  >
                    <p
                      className="mb-2 text-[11px] uppercase tracking-[0.18em] text-white/60"
                      style={{ fontFamily: "var(--font-space-mono), monospace" }}
                    >
                      {dim.focus}
                    </p>
                    <h3 className="text-lg font-bold text-white">{dim.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/72">
                      {dim.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 10 — Arquitetura tecnológica */}
          <section
            id="arquitetura"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="10"
                eyebrow="Engenharia"
                title="Arquitetura tecnológica"
                description="Visão macro separando o front-end implementado em Next.js do contrato futuro de backend e banco de dados."
              />

              <ArchitectureComparisonDiagram />
            </div>
          </section>

          {/* Capítulo 11 — Front-end, backend, APIs e banco de dados */}
          <section
            id="stack"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="11"
                eyebrow="Camadas"
                title="Front-end, backend, APIs e banco de dados"
              />

              <div className="grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-white/15 bg-[#111111]/90 p-6">
                  <h3 className="text-xl font-bold text-white">
                    Front-end atual (no repositório)
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Toda a interface, rotas de autenticação, validação client-side
                    com Zod, animações com GSAP, background 3D Three.js e regras
                    de redirecionamento seguro estão prontos e compilam com{" "}
                    <code className="text-white">strict: true</code>.
                  </p>
                </article>

                <article className="rounded-2xl border border-dashed border-white/25 bg-[#0c0c0c]/90 p-6">
                  <h3 className="text-xl font-bold text-white">
                    Backend, APIs e banco (contrato planejado)
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/72">
                    O arquivo <code className="text-white/90">src/lib/auth/auth-service.ts</code>{" "}
                    define o contrato esperado para <code className="text-white/90">/api/auth/login</code>,{" "}
                    <code className="text-white/90">/api/auth/register</code>,{" "}
                    <code className="text-white/90">/api/auth/resend-verification</code>,{" "}
                    <code className="text-white/90">/api/auth/forgot-password</code> e{" "}
                    <code className="text-white/90">/api/auth/reset-password</code>. O servidor
                    real e o banco persistente ainda serão desenvolvidos.
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* Capítulo 12 — Segurança e privacidade */}
          <section
            id="seguranca"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="12"
                eyebrow="Defesa em profundidade"
                title="Segurança e privacidade"
                description="Medidas já configuradas no cliente e nos cabeçalhos HTTP, ao lado dos requisitos obrigatórios para o servidor quando o backend for ativado."
              />

              <div className="mb-8 grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-white/20 bg-[#121212]/90 p-6">
                  <div className="mb-3 flex items-center gap-2 text-white">
                    <ShieldCheck size={18} aria-hidden="true" />
                    <h3 className="text-lg font-bold">Já implementado no cliente / HTTP</h3>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-white/78">
                    <li>• <code>Content-Security-Policy</code> (CSP) e <code>Strict-Transport-Security</code> (HSTS)</li>
                    <li>• <code>X-Frame-Options: DENY</code> e <code>X-Content-Type-Options: nosniff</code></li>
                    <li>• <code>Referrer-Policy</code>, <code>Permissions-Policy</code> e <code>poweredByHeader: false</code></li>
                    <li>• Validação com <code>Zod</code>, <code>getSafeRedirect</code> contra Open Redirect</li>
                    <li>• Timeout de 15s (<code>AbortController</code>) e <code>cache: &quot;no-store&quot;</code></li>
                    <li>• Limpeza de token da URL (<code>history.replaceState</code>), trava de duplo envio e anti-enumeração</li>
                  </ul>
                </article>

                <article className="rounded-2xl border border-dashed border-white/25 bg-[#0c0c0c]/90 p-6">
                  <div className="mb-3 flex items-center gap-2 text-white/90">
                    <Clock size={18} aria-hidden="true" />
                    <h3 className="text-lg font-bold">Pendente / obrigatório no servidor</h3>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-white/72">
                    <li>• Hash seguro de senha com <code>Argon2id</code> ou <code>bcrypt</code></li>
                    <li>• Sessão em cookies <code>HttpOnly; Secure; SameSite</code></li>
                    <li>• Rate limiting por IP e por conta</li>
                    <li>• Tokens de uso único e expiração curta para e-mail e redefinição</li>
                    <li>• Políticas de acesso (RLS / Security Rules) no banco de dados</li>
                    <li>• Adequação completa à LGPD e publicação de <code>/termos</code> e <code>/privacidade</code></li>
                  </ul>
                </article>
              </div>

              <SecurityCycleDiagram />
            </div>
          </section>

          {/* Capítulo 13 — Tecnologias e ferramentas */}
          <section
            id="tecnologias"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="13"
                eyebrow="Stack real"
                title="Tecnologias e ferramentas utilizadas"
              />

              <div className="grid gap-5 md:grid-cols-2">
                {TECH_CATEGORIES.map((group) => (
                  <article
                    key={group.category}
                    className="rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6"
                  >
                    <p
                      className="mb-4 text-[11px] uppercase tracking-[0.2em] text-white/60"
                      style={{ fontFamily: "var(--font-space-mono), monospace" }}
                    >
                      {group.category}
                    </p>
                    <ul className="space-y-3">
                      {group.items.map((tech) => (
                        <li key={tech.name}>
                          <p className="text-sm font-bold text-white">{tech.name}</p>
                          <p className="text-sm text-white/70">{tech.role}</p>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 14 — Como contribuir */}
          <section
            id="contribuir"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="14"
                eyebrow="Colaboração"
                title="Como contribuir com o projeto"
                description="Um projeto de acessibilidade só se sustenta quando reúne diferentes saberes — técnicos, visuais, comunitários e documentais."
              />

              <div className="grid gap-5 md:grid-cols-2">
                {CONTRIBUTION_AREAS.map((area) => (
                  <article
                    key={area.title}
                    className="rounded-2xl border border-white/12 bg-[#111111]/90 p-6"
                  >
                    <h3 className="text-lg font-bold text-white">{area.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Capítulo 15 — Roadmap */}
          <section
            id="roadmap"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[1200px]">
              <ChapterHeader
                number="15"
                eyebrow="Evolução"
                title="Objetivos futuros e possibilidades de expansão"
                description="Itens fora da Fase 1 estão explicitamente marcados como planejados."
              />

              <div className="grid gap-5 md:grid-cols-2">
                {ROADMAP_ITEMS.map((item) => (
                  <article
                    key={item.phase}
                    className={`rounded-2xl p-6 ${
                      item.status === "Implementado"
                        ? "border border-white/25 bg-[#141414]/90"
                        : "border border-dashed border-white/22 bg-[#0c0c0c]/90"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] uppercase tracking-[0.18em] text-white/65"
                        style={{ fontFamily: "var(--font-space-mono), monospace" }}
                      >
                        {item.phase}
                      </span>
                      <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white/90">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>

              {/* Referências oficiais */}
              <div className="mt-12 rounded-2xl border border-white/12 bg-[#0c0c0c]/90 p-6">
                <h3 className="text-lg font-bold text-white">
                  Referências oficiais e fontes normativas
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {OFFICIAL_REFERENCES.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/80 no-underline transition-colors hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>
                          <span className="block font-bold text-white">
                            {ref.name}
                          </span>
                          <span className="text-xs text-white/60">
                            {ref.source}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-white/60 group-hover:text-white"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Capítulo 16 — FAQ */}
          <section
            id="faq"
            className="scroll-mt-20 border-b border-white/12 px-5 py-20 md:px-10 md:py-28"
          >
            <div className="mx-auto max-w-[900px]">
              <ChapterHeader
                number="16"
                eyebrow="Dúvidas"
                title="Perguntas frequentes"
                description="Respostas diretas sobre o estágio atual do Caminho Livre, segurança e acessibilidade."
              />

              <InstitutionalFaq />
            </div>
          </section>

          {/* Capítulo 17 — Contato e encerramento */}
          <footer
            id="encerramento"
            className={`scroll-mt-20 px-5 py-20 md:px-10 md:py-28 ${styles.credits}`}
          >
            <div className={styles.art} aria-hidden="true"><BlackHole /></div>
            <div className={`${styles.creditContent} mx-auto w-full max-w-[1200px]`}>
              <p
                className="mb-3 text-[11px] uppercase tracking-[0.24em] text-white/65"
                style={{ fontFamily: "var(--font-space-mono), monospace" }}
              >
                17 · Encerramento
              </p>
              <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                Um caminho livre começa com informação clara e acesso real.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/72">
                Retorne à plataforma para explorar as rotas de acesso
                disponíveis hoje. O mapa colaborativo e os serviços de backend
                continuam em planejamento e serão integrados nas próximas fases.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-black no-underline transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Voltar para o início
                </Link>
                <Link
                  href="/entrar"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 text-sm font-bold text-white no-underline transition-colors hover:border-white/65 hover:bg-white/12 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Entrar
                </Link>
                <Link
                  href="/cadastro"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 text-sm font-bold text-white no-underline transition-colors hover:border-white/65 hover:bg-white/12 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Criar conta
                </Link>
              </div>

              <div className={styles.creditDetails}>
                <p className="text-lg font-bold">João Guilherme Carvalho Santos</p>
                <p className="mt-1 text-sm">UNIFAN (Centro Universitário Nobre)</p>
                <div className="mt-4 flex flex-col items-start gap-3">
                  <Link href="/" className={styles.creditLink}>
                    <svg viewBox="0 0 36 36" className="h-5 w-5 shrink-0" aria-hidden="true">
                      <rect width="36" height="36" rx="10" fill="currentColor" opacity=".15" />
                      <path d="M9 24V15C9 12.2386 11.2386 10 14 10H19M14 21L18.5 25L27 14"
                        fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Caminho Livre
                  </Link>
                  <a href="https://github.com/joaoguilhermecarv12-lgtm" className={styles.creditLink}>
                    <Github className="h-5 w-5 shrink-0" aria-hidden="true" />
                    João Guilherme
                  </a>
                  <a href="https://github.com/joaoguilhermecarv12-lgtm" className={styles.profileUrl}>
                    https://github.com/joaoguilhermecarv12-lgtm
                  </a>
                </div>
                <p className="mt-5 text-sm">Apoie o projeto compartilhando a plataforma ou acompanhando o perfil no GitHub.</p>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
