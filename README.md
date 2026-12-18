# Caminho Livre — Tela de Login

PWA colaborativo de acessibilidade urbana. Esta etapa contém apenas a tela `/entrar`.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000 (redireciona para `/entrar`).

## Testes manuais

- Dados inválidos: erros inline abaixo dos campos.
- `erro@teste.com` + senha com 8+ caracteres: erro de credenciais.
- Qualquer outro e-mail válido + senha com 8+ caracteres: sucesso após ~1 s.
- Alto contraste: no DevTools, adicione `data-contrast="high"` ao `<html>`.

## Estrutura

- `src/app/globals.css` — tokens (tema claro e alto contraste) e classes reutilizáveis
- `src/app/layout.tsx` — fontes e `<html lang="pt-BR">`
- `src/app/entrar/page.tsx` — página de login
- `src/components/auth/LoginForm.tsx` — formulário
- `src/components/brand/Logo.tsx` — logo SVG

## Componente atual em /entrar

`/entrar` renderiza o login visual do Caminho Livre (base: Mercury Login, 21st.dev):

- `src/components/ui/caminho-livre-login.tsx` — componente
- `src/app/globals.css` — seção "Login Caminho Livre" (tokens em `@theme inline`, keyframes `float`, estilos escopados em `.mercury-wrapper`)
- `src/lib/utils.ts` — helper `cn`
- `components.json` — configuração shadcn (Tailwind v4)

O login acessível original do Caminho Livre continua em `src/components/auth/LoginForm.tsx` (sem uso no momento).
