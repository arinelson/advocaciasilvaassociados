'use client';

import { ArrowLeft, Shield, Database, UserCheck, FileText, AlertCircle, CheckCircle, Info } from 'lucide-react';
import Link from 'next/link';

export default function LGPD() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center text-blue-900 hover:text-yellow-700 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar para Home
            </Link>
            <div className="text-right">
              <h1 className="text-xl font-serif text-blue-900">Silva & Associados</h1>
              <p className="text-xs text-yellow-700">Advocacia e Consultoria Jurídica</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-100">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl mb-6">
              <Shield className="w-8 h-8 text-yellow-400" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">
              LGPD - Lei Geral de Proteção de Dados
            </h1>
            <p className="text-gray-600 text-lg">
              Nosso compromisso com a proteção dos seus dados pessoais
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Info className="w-6 h-6 mr-3 text-yellow-600" />
              O que é a LGPD?
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                A Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018) 
                é a legislação brasileira que estabelece regras claras sobre a coleta, 
                armazenamento, tratamento e compartilhamento de dados pessoais, 
                tanto no meio digital quanto no físico.
              </p>
              <p>
                Em vigor desde setembro de 2020, a LGPD tem como objetivo principal 
                proteger os direitos fundamentais de liberdade e privacidade, 
                garantindo maior transparência e controle sobre o uso de dados pessoais.
              </p>
            </div>
          </section>

          {/* Key Concepts */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Database className="w-6 h-6 mr-3 text-yellow-600" />
              Conceitos Fundamentais
            </h2>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-3">Dado Pessoal</h3>
                <p className="text-gray-700">
                  Qualquer informação relacionada a pessoa natural identificada ou identificável. 
                  Exemplos: nome, CPF, e-mail, telefone, endereço, dados de localização, etc.
                </p>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="font-semibold text-blue-900 mb-3">Dado Pessoal Sensível</h3>
                <p className="text-gray-700">
                  Dado pessoal sobre origem racial ou étnica, religião, opinião política, 
                  saúde, vida sexual, dados genéticos ou biométricos. Requer maior nível de proteção.
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-semibold text-blue-900 mb-3">Tratamento de Dados</h3>
                <p className="text-gray-700">
                  Toda operação realizada com dados pessoais, como coleta, classificação, 
                  utilização, acesso, reprodução, armazenamento, eliminação, avaliação 
                  ou controle da informação.
                </p>
              </div>
            </div>
          </section>

          {/* Our Commitment */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <UserCheck className="w-6 h-6 mr-3 text-yellow-600" />
              Nosso Compromisso com a LGPD
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-8 rounded-xl border border-blue-100">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Princípios Adotados</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• <strong>Finalidade:</strong> Uso para propósitos legítimos</li>
                    <li>• <strong>Adequação:</strong> Dados compatíveis com finalidades</li>
                    <li>• <strong>Necessidade:</strong> Mínimo de dados necessários</li>
                    <li>• <strong>Livre acesso:</strong> Garantia de acesso aos dados</li>
                    <li>• <strong>Qualidade:</strong> Dados atualizados e corretos</li>
                    <li>• <strong>Transparência:</strong> Informações claras sobre uso</li>
                    <li>• <strong>Segurança:</strong> Proteção adequada dos dados</li>
                    <li>• <strong>Prevenção:</strong> Medidas contra danos</li>
                    <li>• <strong>Não discriminação:</strong> Tratamento justo</li>
                    <li>• <strong>Responsabilização:</strong> Prestação de contas</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Medidas Implementadas</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Nomeação de Encarregado de Proteção de Dados (DPO)</li>
                    <li>• Mapeamento completo de dados pessoais tratados</li>
                    <li>• Análise de impacto na proteção de dados (DPIA)</li>
                    <li>• Políticas internas de segurança da informação</li>
                    <li>• Treinamento contínuo da equipe</li>
                    <li>• Criptografia de dados sensíveis</li>
                    <li>• Controle de acesso restrito</li>
                    <li>• Monitoramento e auditoria regular</li>
                    <li>• Plano de resposta a incidentes</li>
                    <li>• Backup e recuperação de dados</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Legal Basis */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-3 text-yellow-600" />
              Bases Legais para Tratamento
            </h2>
            <div className="space-y-4">
              <div className="bg-white border-2 border-blue-200 p-6 rounded-xl">
                <p className="text-gray-700 mb-4">
                  Em conformidade com o Art. 7º da LGPD, tratamos seus dados pessoais 
                  com base nas seguintes hipóteses legais:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Para Execução de Contrato</h4>
                    <p className="text-sm text-gray-700">
                      Dados necessários para prestação de serviços jurídicos contratados.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Cumprimento de Obrigação Legal</h4>
                    <p className="text-sm text-gray-700">
                      Exigências legais do Estatuto da OAB e legislação processual.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Consentimento do Titular</h4>
                    <p className="text-sm text-gray-700">
                      Autorização expressa para tratamentos específicos, quando necessário.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Interesse Legítimo</h4>
                    <p className="text-sm text-gray-700">
                      Para comunicação e organização administrativa do escritório.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Rights of Data Subjects */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <UserCheck className="w-6 h-6 mr-3 text-yellow-600" />
              Direitos dos Titulares de Dados
            </h2>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h3 className="font-semibold text-blue-900 mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Seus Direitos Garantidos
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Direitos Básicos</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• <strong>Confirmação:</strong> Verificar se tratamos seus dados</li>
                      <li>• <strong>Acesso:</strong> Consultar seus dados pessoais</li>
                      <li>• <strong>Correção:</strong> Atualizar dados incorretos</li>
                      <li>• <strong>Eliminação:</strong> Solicitar remoção de dados</li>
                      <li>• <strong>Portabilidade:</strong> Transferir dados para outro fornecedor</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Direitos Adicionais</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• <strong>Informação:</strong> Saber com quem compartilhamos</li>
                      <li>• <strong>Revogação:</strong> Retirar consentimento</li>
                      <li>• <strong>Revisão:</strong> Decisões automatizadas</li>
                      <li>• <strong>Oposição:</strong> Contestar tratamento</li>
                      <li>• <strong>Explicação:</strong> Esclarecimentos sobre uso</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-yellow-600" />
                  Como Exercer Seus Direitos
                </h3>
                <p className="text-gray-700 mb-4">
                  Para exercer qualquer um dos seus direitos, entre em contato com nosso 
                  Encarregado de Proteção de Dados (DPO) através dos canais abaixo:
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-gray-700">
                    <strong>E-mail:</strong> dpo@silvaassociados.adv.br<br />
                    <strong>Telefone:</strong> (11) 3456-7890<br />
                    <strong>Endereço:</strong> Av. Paulista, 1000 - São Paulo/SP
                  </p>
                </div>
                <p className="text-gray-700 mt-4 text-sm">
                  Responderemos sua solicitação em até 15 (quinze) dias corridos, 
                  conforme determina a LGPD.
                </p>
              </div>
            </div>
          </section>

          {/* Data Breach */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <AlertCircle className="w-6 h-6 mr-3 text-yellow-600" />
              Comunicação de Incidentes
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Em caso de incidente de segurança que possa gerar risco relevante 
                aos direitos e liberdades dos titulares de dados, adotamos as seguintes 
                providências:
              </p>
              <ul className="space-y-2">
                <li>• <strong>Notificação imediata</strong> à Autoridade Nacional de Proteção de Dados (ANPD)</li>
                <li>• <strong>Comunicação aos titulares</strong> afetados, quando necessário</li>
                <li>• <strong>Adoção de medidas corretivas</strong> para mitigar danos</li>
                <li>• <strong>Investigação completa</strong> das causas e consequências</li>
                <li>• <strong>Documentação detalhada</strong> do incidente e das ações tomadas</li>
              </ul>
            </div>
          </section>

          {/* International Transfer */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Transferência Internacional</h2>
            <div className="bg-white border-2 border-blue-200 p-8 rounded-xl">
              <p className="text-gray-700 mb-4">
                Não realizamos transferências internacionais de dados pessoais sem 
                garantias adequadas de proteção, conforme exigido pela LGPD. 
                Qualquer transferência internacional será realizada apenas:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>• Para países com grau de proteção de dados adequado</li>
                <li>• Mediante cláusulas contratuais específicas</li>
                <li>• Com garantias suplementares de proteção</li>
                <li>• Com consentimento explícito do titular</li>
              </ul>
            </div>
          </section>

          {/* Compliance Program */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Programa de Conformidade</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-3">Estrutura de Governança</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Encarregado de Proteção de Dados (DPO)</li>
                  <li>• Comitê de Privacidade e Proteção de Dados</li>
                  <li>• Políticas e procedimentos internos</li>
                  <li>• Programa de treinamento contínuo</li>
                  <li>• Auditorias e avaliações regulares</li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-3">Monitoramento e Melhoria</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Avaliação de impacto na proteção de dados</li>
                  <li>• Monitoramento contínuo de atividades</li>
                  <li>• Atualização constante de políticas</li>
                  <li>• Feedback e sugestões dos titulares</li>
                  <li>• Adaptação a novas regulamentações</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-8">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Contato LGPD</h2>
            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-8 rounded-xl border border-blue-100">
              <p className="text-gray-700 mb-6">
                Para exercer seus direitos, fazer denúncias ou obter mais informações 
                sobre nosso programa de conformidade com a LGPD:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Encarregado de Proteção de Dados (DPO)</h3>
                  <p className="text-gray-700">
                    <strong>E-mail:</strong> dpo@silvaassociados.adv.br<br />
                    <strong>Telefone:</strong> (11) 3456-7890<br />
                    <strong>WhatsApp:</strong> (11) 98765-4321
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Informações Adicionais</h3>
                  <p className="text-gray-700">
                    <strong>Horário de Atendimento:</strong> 9h às 18h<br />
                    <strong>Prazo de Resposta:</strong> Até 15 dias<br />
                    <strong>Idiomas:</strong> Português e Inglês
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-4">
                Nosso programa de conformidade com a LGPD demonstra nosso compromisso 
                inabalável com a proteção da sua privacidade e com as melhores 
                práticas de governança de dados.
              </p>
              <Link 
                href="/" 
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-medium rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all"
              >
                Voltar para Home
                <ArrowLeft className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}