import type { Metadata } from "next";

export const metadata: Metadata = { title: "Termos de uso | Caminho Livre" };

export default function TermsPage() {
  return (
    <article>
      <h1>Termos de uso</h1>
      <p>Estes termos apresentam as condições gerais de uso do Caminho Livre, projeto voltado à acessibilidade urbana colaborativa.</p>
      <h2>1. Disponibilidade</h2>
      <p>O projeto está em desenvolvimento. Algumas funcionalidades podem estar indisponíveis ou mudar durante a evolução da plataforma.</p>
      <h2>2. Uso responsável</h2>
      <p>Use a plataforma de forma respeitosa e forneça informações corretas ao preencher formulários. Ao compartilhar informações sobre acessibilidade, evite expor dados pessoais de terceiros.</p>
      <h2>3. Informações sobre acessibilidade</h2>
      <p>As informações colaborativas podem variar conforme o local e o momento. Verifique as condições reais antes de planejar um deslocamento.</p>
      <h2>4. Privacidade</h2>
      <p>Consulte o <a href="/privacidade">aviso de privacidade</a> para conhecer as informações disponíveis sobre o tratamento de dados pessoais.</p>
      <h2>5. Atualizações</h2>
      <p>Estes termos poderão ser atualizados conforme o projeto evoluir. A versão vigente será disponibilizada nesta página.</p>
    </article>
  );
}
