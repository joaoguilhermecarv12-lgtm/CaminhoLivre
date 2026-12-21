import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacidade | Caminho Livre" };

export default function PrivacyPage() {
  return (
    <article>
      <h1>Aviso de privacidade</h1>
      <p>Este aviso descreve a proposta de tratamento de dados pessoais no Caminho Livre, à luz da Lei Geral de Proteção de Dados Pessoais (LGPD).</p>
      <h2>1. Dados e finalidades</h2>
      <p>As interfaces de cadastro e acesso podem solicitar dados de identificação e contato, como nome e e-mail, além de informações necessárias à conta. A finalidade é permitir o cadastro, o acesso e a recuperação da conta quando esses serviços estiverem disponíveis.</p>
      <p>As preferências de tema e gráficos são armazenadas no navegador para lembrar suas escolhas.</p>
      <h2>2. Compartilhamento e conservação</h2>
      <p>Os fornecedores envolvidos, os prazos de conservação e as hipóteses legais de cada tratamento devem ser informados conforme os serviços efetivamente utilizados. Essas informações ainda precisam ser confirmadas antes da operação pública.</p>
      <h2>3. Seus direitos</h2>
      <p>A LGPD prevê, conforme as condições legais, confirmação do tratamento, acesso, correção, portabilidade, eliminação e revogação do consentimento. Consulte a <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares">orientação da ANPD sobre os direitos dos titulares</a>.</p>
      <h2>4. Contato e responsável</h2>
      <p>A identificação do controlador e o canal para solicitações de privacidade ainda precisam ser definidos pelo responsável pelo projeto antes da publicação. Evite enviar dados pessoais em canais públicos.</p>
      <h2>5. Referência</h2>
      <p>Consulte a <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">Lei nº 13.709/2018</a> para conhecer a legislação aplicável.</p>
    </article>
  );
}
