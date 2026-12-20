# Caminho Livre — Tela de Login

PWA colaborativo de acessibilidade urbana. Esta etapa contém apenas a tela `/entrar`.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Telas de autenticação

| Rota | O que é |
|---|---|
| `/entrar` | Login (aceita `?callbackUrl=/rota-interna`) |
| `/cadastro` | Criar conta |
| `/esqueci-senha` | Pedir link de recuperação |
| `/redefinir-senha?token=...` | Definir nova senha |

- `src/app/(auth)/layout.tsx` + `components/auth/AuthBackdrop.tsx`: fundo líquido compartilhado
- `components/auth/AuthShell.tsx`: cabeçalho/título; `components/auth/fields.tsx`: campos e botões
- `src/lib/auth/auth-service.ts`: **única** camada que fala com o backend

## Modo demonstração (somente `npm run dev`)

`.env.development` ativa `NEXT_PUBLIC_AUTH_DEMO=true` (aviso visível na tela; nunca ativa em produção).

- `erro@teste.com`: credenciais inválidas | `existe@teste.com`: e-mail já cadastrado
- `offline@teste.com`: falha de rede | `autologin@teste.com`: cadastro entra direto
- `/redefinir-senha?token=demo` (válido) ou `?token=expirado` (link expirado)
- Alto contraste do app: `data-contrast="high"` no `<html>`

Sem o modo demonstração, as telas chamam `/api/auth/*` e mostram erro claro se o servidor não responder.

## Contrato esperado do backend

Todos `POST`, JSON, cookies httpOnly (`credentials: include`). Erros: `{ "code": "..." }`.

| Rota | Corpo | Sucesso | Erros |
|---|---|---|---|
| `/api/auth/login` | `{email, password}` | 200 + cookie de sessão | 401 `INVALID_CREDENTIALS`, 403 `EMAIL_NOT_VERIFIED`, 429 `RATE_LIMITED` |
| `/api/auth/register` | `{name, email, password, acceptedTerms: true}` | 201 `{status: "authenticated" \| "verification_required"}` | 409 `EMAIL_ALREADY_REGISTERED`, 422 `WEAK_PASSWORD`, 429 |
| `/api/auth/resend-verification` | `{email}` | 202 (resposta neutra) | 429 |
| `/api/auth/forgot-password` | `{email}` | 202 sempre, exista ou não a conta | 429 (com `Retry-After`) |
| `/api/auth/reset-password` | `{token, password}` | 200 | 400/410 `TOKEN_INVALID`, 422 `WEAK_PASSWORD` |
| `GET /api/auth/google?redirect=/rota` | n/a | redireciona ao OAuth do Google | n/a |

O e-mail de recuperação deve apontar para `/redefinir-senha?token=<token>` (ou `#token=`).
O token deve ser de uso único e expirar. As telas removem o token da URL ao carregar.

## Pendências

- `src/lib/legal.ts`: preencher as rotas de Termos de Uso e Política de Privacidade quando existirem
- `src/app/page.tsx` é um placeholder: substituir pela página inicial com o mapa
- `NEXT_PUBLIC_AUTH_GOOGLE=true` só quando o OAuth estiver configurado no backend


## Aparência e desempenho

Os controles no canto superior alternam o tema branco e o modo de gráficos reduzidos. As preferências ficam no armazenamento local do navegador.

No modo reduzido, a cena 3D é substituída por um fundo estático. A abertura institucional usa uma imagem local do buraco negro e respeita a preferência de movimento reduzido do sistema. Para regenerar as imagens, execute `node scripts/generate-black-hole.cjs`.

## Verificação

```bash
npm run lint
npm run build
```

As fontes são carregadas localmente para permitir a compilação sem acesso ao Google Fonts. O avatar público do GitHub usa um ícone alternativo caso a imagem não carregue.
