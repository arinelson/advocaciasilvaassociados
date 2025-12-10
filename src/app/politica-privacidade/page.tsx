'use client';

import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react';
import Link from 'next/link';

export default function PoliticaPrivacidade() {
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
              Política de Privacidade
            </h1>
            <p className="text-gray-600 text-lg">
              Última atualização: {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Eye className="w-6 h-6 mr-3 text-yellow-600" />
              Introdução
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Esta Política de Privacidade descreve como Silva & Associados Advocacia 
                e Consultoria Jurídica ("nós", "nosso" ou "escritório") coleta, utiliza, 
                armazena e protege as informações pessoais dos visitantes e clientes 
                que acessam nosso site e utilizam nossos serviços.
              </p>
              <p>
                Estamos comprometidos com a proteção da sua privacidade e com o cumprimento 
                da Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e demais 
                legislações aplicáveis à proteção de dados pessoais.
              </p>
            </div>
          </section>

          {/* Data Collection */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Database className="w-6 h-6 mr-3 text-yellow-600" />
              Quais Dados Coletamos
            </h2>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-3">Dados Fornecidos Voluntariamente</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Nome completo</li>
                  <li>• Endereço de e-mail</li>
                  <li>• Telefone/WhatsApp</li>
                  <li>• Endereço residencial/comercial</li>
                  <li>• Informações profissionais</li>
                  <li>• Descrição do caso ou necessidade jurídica</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="font-semibold text-blue-900 mb-3">Dados Coletados Automaticamente</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Endereço IP</li>
                  <li>• Tipo de navegador e sistema operacional</li>
                  <li>• Páginas acessadas e tempo de navegação</li>
                  <li>• Data e hora do acesso</li>
                  <li>• Informações de cookies</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Purpose */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Lock className="w-6 h-6 mr-3 text-yellow-600" />
              Finalidade da Coleta
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Utilizamos seus dados pessoais para as seguintes finalidades:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-semibold text-blue-900 mb-3">Prestação de Serviços</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Análise de casos jurídicos</li>
                    <li>• Elaboração de documentos</li>
                    <li>• Representação legal</li>
                    <li>• Consultoria jurídica</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-semibold text-blue-900 mb-3">Comunicação</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Responder solicitações</li>
                    <li>• Agendar consultas</li>
                    <li>• Enviar atualizações</li>
                    <li>• Informações sobre serviços</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Data Sharing */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Compartilhamento de Dados</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Não compartilhamos, vendemos ou alugamos suas informações pessoais a terceiros, 
                exceto nas seguintes circunstâncias:
              </p>
              <ul className="space-y-2">
                <li>• Com seu consentimento explícito</li>
                <li>• Quando necessário para cumprir obrigação legal</li>
                <li>• Para proteger nossos direitos, propriedade ou segurança</li>
                <li>• Com fornecedores de serviços essenciais (sob confidencialidade)</li>
              </ul>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6 flex items-center">
              <Shield className="w-6 h-6 mr-3 text-yellow-600" />
              Segurança dos Dados
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                Implementamos medidas técnicas e organizacionais adequadas para proteger 
                seus dados pessoais contra acesso não autorizado, perda, destruição ou 
                alteração indevida, incluindo:
              </p>
              <ul className="space-y-2">
                <li>• Criptografia de dados sensíveis</li>
                <li>• Controle de acesso restrito</li>
                <li>• Monitoramento constante</li>
                <li>• Backup regular</li>
                <li>• Treinamento da equipe</li>
              </ul>
            </div>
          </section>

          {/* Rights */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Seus Direitos</h2>
            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-8 rounded-xl border border-blue-100">
              <p className="text-gray-700 mb-6 font-medium">
                Conforme a LGPD, você tem os seguintes direitos sobre seus dados pessoais:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Direitos Fundamentais</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Confirmar a existência de tratamento</li>
                    <li>• Acessar seus dados pessoais</li>
                    <li>• Corrigir dados incompletos</li>
                    <li>• Solicitar exclusão de dados</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Direitos Adicionais</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Revogar consentimento</li>
                    <li>• Portabilidade de dados</li>
                    <li>• Informação sobre compartilhamento</li>
                    <li>• Oposição ao tratamento</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Contato e DPO</h2>
            <div className="bg-white border-2 border-blue-200 p-8 rounded-xl">
              <p className="text-gray-700 mb-6">
                Para exercer seus direitos ou tirar dúvidas sobre esta Política de Privacidade, 
                entre em contato com nosso Encarregado de Proteção de Dados (DPO):
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Informações de Contato</h3>
                  <p className="text-gray-700">
                    <strong>E-mail:</strong> dpo@silvaassociados.adv.br<br />
                    <strong>Telefone:</strong> (11) 3456-7890<br />
                    <strong>Endereço:</strong> Av. Paulista, 1000 - São Paulo/SP
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-3">Prazo de Resposta</h3>
                  <p className="text-gray-700">
                    Responderemos sua solicitação em até 15 (quinze) dias corridos, 
                    conforme determina a LGPD.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-8">
            <h2 className="text-2xl font-serif text-blue-900 mb-6">Atualizações desta Política</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed">
              <p>
                Esta Política de Privacidade pode ser atualizada periodicamente para refletir 
                mudanças em nossas práticas de tratamento de dados ou em requisitos legais. 
                Recomendamos revisar esta página regularmente para estar ciente de quaisquer 
                alterações.
              </p>
              <p className="mt-4">
                A versão mais recente desta política estará sempre disponível em nosso site 
                e a data da última atualização será indicada no início deste documento.
              </p>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-8 mt-12">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-4">
                Esta política está em conformidade com a Lei Geral de Proteção de Dados (LGPD) 
                e demonstra nosso compromisso com a proteção da sua privacidade.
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