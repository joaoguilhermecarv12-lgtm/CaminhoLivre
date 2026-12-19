# Correções aplicadas (Caminho Livre)

## O que foi corrigido neste ZIP
1. **Rotas duplicadas removidas:**
   - Excluído `src/app/entrar/page.tsx` (mantendo apenas `src/app/(auth)/entrar/page.tsx` no seu projeto).
   - Excluída a cópia duplicada de `esqueci-senha/page.tsx` (mantida apenas `src/app/(auth)/esqueci-senha/page.tsx`).
2. **Tema visual restaurado em `src/app/globals.css`:**
   - Fundo das telas de autenticação voltou para preto puro (`#000000`).
   - Esferas/blobs voltaram para tons neutros de cinza/prateado metálico fosco com movimento curto (`@keyframes float`), sem tom verde-petróleo/ciano.
   - Glow do input ao focar voltou para branco, botão principal pill branco sólido com hover prata, botão explorar monocromático e links sem sublinhado padrão (`.text-link` / `.inline-link`).
   - Corte vertical corrigido com `display: flex; flex-direction: column;` + `margin: auto` em `.auth-container` e espaçamento compactado para caber inteiro em `1280×720` sem cortar o título nem o botão inferior.
   - Tokens globais `:root`, `[data-contrast="high"]` e tokens do shadcn/ui preservados intactos.
   - Adicionado ajuste de autofill do navegador para evitar fundo claro nos inputs.
3. **Estrutura de pastas organizada:**
   - `extensions.json` colocado em `.vscode/extensions.json`.
   - Os demais arquivos foram recolocados nos seus caminhos reais (`src/app/...`).

## Arquivos que NÃO estão neste ZIP (de propósito)
`src/components/`, `src/lib/` e `src/app/(auth)/entrar/page.tsx` não foram enviados na conversa, então **não foram incluídos** aqui para não sobrescrever seu código real.

## Como aplicar no seu projeto
1. **Antes de extrair**, apague as duas pastas duplicadas fora de `(auth)` no seu repositório (extrair um ZIP não apaga pastas antigas):
   - No PowerShell:
     ```powershell
     Remove-Item -Recurse -Force src/app/entrar
     Remove-Item -Recurse -Force src/app/esqueci-senha
     ```
   - No Bash/Mac/Linux:
     ```bash
     rm -rf src/app/entrar src/app/esqueci-senha
     ```
   *(Confirme antes que `src/app/(auth)/entrar/page.tsx` existe no seu projeto — é ele que permanece.)*
2. Extraia o conteúdo deste ZIP na raiz do projeto, substituindo os arquivos correspondentes (especialmente `src/app/globals.css`).
3. Teste o build localmente:
   ```bash
   npm run lint
   npm run build
   ```
4. Suba para a branch `main`:
   ```bash
   git add -A
   git commit -m "fix(auth): remove rotas duplicadas e restaura tema preto e prata sem corte"
   git push origin main
   ```

## Se alguma esfera cinza continuar atrás dos campos
As coordenadas (`top`/`left`/`right`/`bottom`) e tamanhos exatos de cada esfera ficam dentro de `src/components/auth/AuthBackdrop.tsx`. Se quiser reposicioná-las exatamente nos cantos (duas menores embaixo à esquerda e a massa maior embaixo à direita), basta enviar esse arquivo para ajuste.
