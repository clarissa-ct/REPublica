import { Link } from 'react-router-dom'

import {
  ShieldCheck,
  ArrowLeft
} from 'lucide-react'

import '../styles/privacidade.css'

export default function Privacidade() {
  return (
    <main className="container privacidade-page">

      <Link to="/" className="privacidade-voltar">
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar para o início
      </Link>

      <header className="privacidade-header">

        <div className="privacidade-icon">
          <ShieldCheck size={32} aria-hidden="true" />
        </div>

        <h1>Política de Privacidade</h1>

        <p>
          Saiba como suas informações são coletadas,
          utilizadas e protegidas pelo REPublica.
        </p>

        <span className="privacidade-data">
          Última atualização: 8 de dezembro de 2026
        </span>

      </header>

      <article className="privacidade-conteudo">

        <section>
          <h2>1. Sobre o REPublica</h2>

          <p>
            O REPublica é uma plataforma desenvolvida
            como projeto acadêmico da disciplina de
            Sistemas Web da Universidade Federal de
            Ouro Preto (UFOP), com o objetivo de
            facilitar a divulgação e a busca por
            vagas em repúblicas estudantis.
          </p>

          <p>
            Esta política apresenta informações sobre
            o tratamento de dados pessoais realizado
            pela plataforma.
          </p>
        </section>

        <section>
          <h2>2. Dados coletados</h2>

          <p>
            Para utilizar as funcionalidades de
            gerenciamento de repúblicas e vagas,
            solicitamos os seguintes dados dos
            responsáveis:
          </p>

          <ul>
            <li>Nome completo;</li>
            <li>Endereço de e-mail;</li>
            <li>Número de telefone;</li>
            <li>Senha de acesso.</li>
          </ul>

          <p>
            Também são armazenadas as informações
            cadastradas sobre as repúblicas e seus
            anúncios, incluindo localização, descrição,
            valores, disponibilidade, características,
            regras de convivência e informações de contato.
          </p>

          <p>
            A consulta pública de vagas não exige
            cadastro de usuário.
          </p>
        </section>

        <section>
          <h2>3. Finalidade do tratamento</h2>

          <p>
            As informações coletadas são utilizadas
            para:
          </p>

          <ul>
            <li>
              Permitir o cadastro e a autenticação
              dos responsáveis;
            </li>

            <li>
              Identificar os responsáveis pelas
              repúblicas e vagas cadastradas;
            </li>

            <li>
              Possibilitar o gerenciamento das
              informações e dos anúncios;
            </li>

            <li>
              Facilitar o contato entre estudantes
              e responsáveis;
            </li>

            <li>
              Manter a segurança e o funcionamento
              da plataforma.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Informações públicas</h2>

          <p>
            As informações dos anúncios disponíveis
            podem ser consultadas publicamente, sem
            necessidade de autenticação.
          </p>

          <p>
            Isso inclui o nome da república, bairro,
            endereço quando informado, descrição,
            características, regras, valor,
            disponibilidade e contato cadastrado
            para a vaga.
          </p>

          <div className="privacidade-aviso">
            O responsável deve informar apenas dados
            de contato e localização que esteja
            autorizado a divulgar. Dados pessoais de
            terceiros não devem ser publicados sem
            autorização ou outra base legal aplicável.
          </div>

          <p>
            Os dados utilizados exclusivamente para
            autenticação não são disponibilizados
            publicamente pela plataforma.
          </p>
        </section>

        <section>
          <h2>5. Armazenamento e segurança</h2>

          <p>
            Os dados são armazenados em um banco
            PostgreSQL hospedado na infraestrutura
            do Neon. A aplicação utiliza o Render
            como serviço de hospedagem.
          </p>

          <p>
            São adotadas medidas de segurança
            destinadas à proteção das informações,
            incluindo:
          </p>

          <ul>
            <li>
              Armazenamento de senhas por meio
              de hash criptográfico;
            </li>

            <li>
              Autenticação para acesso às
              funcionalidades administrativas;
            </li>

            <li>
              Controle de acesso aos registros
              de cada responsável;
            </li>

            <li>
              Comunicação por HTTPS no ambiente
              de produção;
            </li>

            <li>
              Validação de dados e limitação
              de requisições.
            </li>
          </ul>

          <p>
            Embora sejam adotadas medidas de proteção,
            nenhum sistema está completamente livre
            de riscos de segurança.
          </p>
        </section>

        <section>
          <h2>6. Cookies e autenticação</h2>

          <p>
            A plataforma utiliza cookies necessários
            para manter a autenticação dos
            responsáveis durante a utilização
            do sistema.
          </p>

          <p>
            Esses cookies permitem identificar
            sessões autenticadas e proteger o
            acesso às funcionalidades restritas.
          </p>

          <p>
            O cookie de autenticação é removido
            do navegador ao realizar o logout.
          </p>
        </section>

        <section>
          <h2>7. Serviços externos</h2>

          <p>
            O REPublica utiliza serviços externos
            necessários ao funcionamento da
            plataforma:
          </p>

          <ul>
            <li>
              <strong>Render:</strong> hospedagem
              da aplicação;
            </li>

            <li>
              <strong>Neon:</strong> armazenamento
              dos dados no banco PostgreSQL;
            </li>

            <li>
              <strong>ViaCEP:</strong> consulta de
              informações de endereço a partir
              do CEP informado pelo responsável.
            </li>
          </ul>

          <p>
            Na consulta ao ViaCEP, a aplicação
            encaminha o CEP informado para obter
            os dados de localização. O CEP não é
            armazenado em um campo próprio do
            banco de dados.
          </p>

          <p>
            O tratamento realizado por esses
            fornecedores também está sujeito às
            respectivas políticas de privacidade.
          </p>
        </section>

        <section>
          <h2>8. Direitos dos titulares</h2>

          <p>
            Conforme a Lei Geral de Proteção de
            Dados Pessoais (Lei nº 13.709/2018),
            os titulares podem solicitar, quando
            aplicável:
          </p>

          <ul>
            <li>
              Confirmação da existência de tratamento;
            </li>

            <li>Acesso aos dados pessoais;</li>

            <li>
              Correção de informações incompletas,
              inexatas ou desatualizadas;
            </li>

            <li>
              Anonimização, bloqueio ou eliminação
              de dados nas hipóteses previstas em lei;
            </li>

            <li>
              Informações sobre o compartilhamento
              de dados;
            </li>

            <li>
              Portabilidade dos dados, quando aplicável;
            </li>

            <li>
              Revogação do consentimento, quando
              essa for a base legal utilizada.
            </li>
          </ul>

          <p>
            Os responsáveis podem consultar e
            atualizar suas informações pessoais
            diretamente na página Meu Perfil.
            Outras solicitações podem ser encaminhadas
            à equipe responsável pelo projeto.
          </p>
        </section>

        <section>
          <h2>9. Retenção dos dados</h2>

          <p>
            Os dados serão mantidos enquanto forem
            necessários às finalidades do projeto,
            observadas as hipóteses de conservação
            previstas na legislação aplicável.
          </p>

          <p>
            Solicitações de exclusão serão avaliadas
            pela equipe responsável, considerando
            as necessidades de funcionamento e
            eventuais obrigações legais.
          </p>
        </section>

        <section>
          <h2>10. Contato</h2>

          <p>
            Para esclarecimentos sobre esta política
            ou solicitações relacionadas aos dados
            pessoais, entre em contato com a equipe
            responsável pelo REPublica.
          </p>

          <p>
            <strong>Equipe do projeto:</strong>
            {' '}Clarissa Cesar Tomaz e Yuri Lima Ribeiro.
          </p>

          <p>
            <strong>E-mail:</strong>
            {' '}clarissa.tomaz@aluno.ufop.edu.br
          </p>
        </section>

        <section>
          <h2>11. Atualizações desta política</h2>

          <p>
            Esta política poderá ser atualizada
            para acompanhar alterações nas
            funcionalidades da plataforma ou
            nas práticas de tratamento de dados.
            A versão vigente estará disponível
            nesta página.
          </p>
        </section>

      </article>
    </main>
  )
}
