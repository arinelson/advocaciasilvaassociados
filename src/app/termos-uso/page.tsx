'use client';

import { ArrowLeft, FileText, Scale, AlertTriangle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function TermosUso() {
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
              <FileText className="w-8 h-8 text-yellow-400" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">
              Termos de Uso
            </h1>
            <p className="text-gray-600 text-lg">
              Última atualização: {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Scale className="w-6 h-6 mr-3 text-yellow-600" />
              Introdução e Aceitação
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Bem-vindo ao site de Silva & Associados Advocacia e Consultoria Jurídica. 
                Estes Termos de Uso ("Termos") regem o acesso e utilização de nosso 
                site, serviços e conteúdos disponibilizados online.
              </p>
              <p>
                Ao acessar ou utilizar nosso site, você declara ter lido, compreendido 
                e concordado com estes Termos de Uso em sua totalidade. Caso não concorde 
                com qualquer parte destes termos, por favor, não utilize nossos serviços.
              </p>
            </div>
          </section>

          {/* Services Description */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-yellow-600" />
              Descrição dos Serviços
            </h2>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-3">Serviços Jurídicos Oferecidos</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Consultoria jurídica nas áreas de Direito Civil e Empresarial</li>
                  <li>• Elaboração e análise de contratos</li>
                  <li>• Representação judicial e extrajudicial</li>
                  <li>• Assessoria preventiva e consultiva</li>
                  <li>• Mediação e arbitragem</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="font-semibold text-blue-900 mb-3">Limitações dos Serviços Online</h3>
                <p className="text-gray-700 mb-3">
                  Informamos que as informações disponibilizadas em nosso site têm caráter 
                  meramente informativo e educativo, não constituindo:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Consultoria jurídica personalizada</li>
                  <li>• Opinião legal sobre casos específicos</li>
                  <li>• Substituição de advogado qualificado</li>
                  <li>• Garantia de resultados em processos judiciais</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Responsibilities */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Obrigações e Responsabilidades</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-3">Nossas Obrigações</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Fornecer informações precisas e atualizadas</li>
                  <li>• Manter a segurança e funcionamento do site</li>
                  <li>• Respeitar a confidencialidade das informações</li>
                  <li>• Atuar conforme o Código de Ética da OAB</li>
                  <li>• Cumprir com a legislação vigente</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-3">Suas Obrigações</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Fornecer informações verdadeiras</li>
                  <li>• Respeitar os direitos de propriedade intelectual</li>
                  <li>• Não utilizar o site para fins ilícitos</li>
                  <li>• Manter atualizados seus dados de contato</li>
                  <li>• Comunicar-se de forma respeitosa</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Important Warnings */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-3 text-yellow-600" />
              Avisos Importantes
            </h2>
            <div className="bg-gradient-to-r from-red-50 to-yellow-50 p-8 rounded-xl border border-red-100">
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Sobre Relação Cliente-Advogado</h3>
                  <p>
                    A comunicação através do site não estabelece automaticamente uma 
                    relação contratual cliente-advogado. Esta relação somente será formalizada 
                    mediante contrato específico assinado por ambas as partes.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Sobre Sigilo Profissional</h3>
                  <p>
                    As informações compartilhadas em consultas formais são protegidas 
                    pelo sigilo profissional, conforme dispõe o Estatuto da Advocacia 
                    e o Código de Ética da OAB.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Sobre Resultados</h3>
                  <p>
                    Em conformidade com o Código de Ética da OAB, não garantimos resultados 
                    em processos judiciais, pois estes dependem de múltiplos fatores 
                    alheios ao controle do advogado.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Propriedade Intelectual</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Todo o conteúdo deste site, incluindo textos, imagens, logos, design, 
                gráficos e elementos de programação, é protegido por leis de propriedade 
                intelectual e pertence a Silva & Associados ou está licenciado para uso.
              </p>
              <p>
                É proibida a reprodução, distribuição, modificação ou uso comercial 
                de qualquer conteúdo deste site sem autorização expressa e por escrito 
                de Silva & Associados.
              </p>
            </div>
          </section>

          {/* Privacy */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Privacidade e Proteção de Dados</h2>
            <div className="bg-white border-2 border-blue-200 p-8 rounded-xl">
              <p className="text-gray-700 mb-4">
                Sua privacidade é fundamental para nós. O tratamento de seus dados 
                pessoais está em conformidade com nossa Política de Privacidade e 
                com a Lei Geral de Proteção de Dados (LGPD).
              </p>
              <p className="text-gray-700">
                Ao utilizar nossos serviços, você concorda com a coleta e tratamento 
                de seus dados conforme descrito em nossa Política de Privacidade, 
                que pode ser acessada através do link disponível em nosso site.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Limitação de Responsabilidade</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Silva & Associados não se responsabiliza por:
              </p>
              <ul className="space-y-2">
                <li>• Danos diretos ou indiretos resultantes do uso do site</li>
                <li>• Interrupções temporárias no funcionamento do site</li>
                <li>• Conteúdo de sites terceiros vinculados</li>
                <li>• Decisões tomadas com base em informações do site</li>
                <li>• Perdas de dados ou informações transmitidas</li>
              </ul>
            </div>
          </section>

          {/* Term Duration */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Vigência e Alterações</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Estes Termos de Uso vigoram por tempo indeterminado e podem ser 
                alterados unilateralmente por Silva & Associados a qualquer momento, 
                visando adequar-se a novas exigências legais ou melhorar nossos serviços.
              </p>
              <p>
                As alterações entrarão em vigor imediatamente após sua publicação 
                no site. O uso continuado do site após as alterações constitui 
                aceitação dos novos termos.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Lei Aplicável e Foro</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed">
              <p>
                Estes Termos de Uso são regidos pelas leis da República Federativa 
                do Brasil. Quaisquer controvérsias decorrentes deste documento serão 
                resolvidas no Foro da Comarca de São Paulo - SP, com expressa renúncia 
                a qualquer outro, por mais privilegiado que seja.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-8">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Contato</h2>
            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-8 rounded-xl border border-blue-100">
              <p className="text-gray-700 mb-6">
                Para dúvidas, esclarecimentos ou informações adicionais sobre 
                estes Termos de Uso, entre em contato:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Informações de Contato</h3>
                  <p className="text-gray-700">
                    <strong>E-mail:</strong> contato@silvaassociados.adv.br<br />
                    <strong>Telefone:</strong> (11) 3456-7890<br />
                    <strong>Endereço:</strong> Av. Paulista, 1000 - São Paulo/SP
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Horário de Atendimento</h3>
                  <p className="text-gray-700">
                    Segunda a Sexta: 9h às 18h<br />
                    Sábados: 9h às 12h
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-4">
                Estes Termos de Uso estão em conformidade com o Código de Ética 
                e Disciplina da OAB e com a legislação brasileira vigente.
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