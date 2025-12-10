'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  options?: string[];
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showOptions, setShowOptions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    // Mensagem de boas-vindas após 3 segundos
    const timer = setTimeout(() => {
      if (!isOpen && messages.length === 0) {
        setIsOpen(true);
        setTimeout(() => {
          addBotMessage('Olá! Sou o assistente do Silva & Associados. Como posso ajudar?', ['Agendar consulta', 'Áreas de atuação', 'Contato']);
        }, 500);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const addBotMessage = (text: string, options?: string[]) => {
    const botMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, botMessage]);
    if (options) {
      setShowOptions(options);
    }
  };

  const addUserMessage = (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setShowOptions([]);
    processUserInput(text);
  };

  const processUserInput = (input: string) => {
    setIsTyping(true);
    const lowerInput = input.toLowerCase().trim();

    setTimeout(() => {
      let responseText = '';
      let options: string[] | undefined;

      // Verificar se é um número de telefone
      const phonePattern = /\d{10,11}/;
      if (phonePattern.test(input.replace(/\D/g, ''))) {
        responseText = 'Identifiquei um número de telefone! Como posso ajudar?\n\n📞 **Opções de atendimento:**\n• Falar com um advogado agora\n• Agendar consulta\n• Enviar WhatsApp\n• Informações sobre honorários';
        options = ['Falar com advogado', 'Agendar consulta', 'Enviar WhatsApp', 'Honorários'];
      }
      // Saudações
      else if (lowerInput.includes('oi') || lowerInput.includes('ola') || lowerInput.includes('bom dia') || lowerInput.includes('boa tarde') || lowerInput.includes('boa noite')) {
        responseText = 'Olá! Sou o assistente virtual do Silva & Associados. Em que posso ajudar?\n\n📋 **Escolha uma opção:**\n• Falar com advogado\n• Agendar consulta\n• Ver áreas de atuação\n• Informações de contato';
        options = ['Falar com advogado', 'Agendar consulta', 'Áreas de atuação', 'Contato'];
      }
      // Áreas de atuação
      else if (lowerInput.includes('áreas') || lowerInput.includes('areas') || lowerInput.includes('direito')) {
        responseText = '🏛️ **Nossas especialidades:**\n\n1️⃣ **Direito Civil**\n• Contratos e obrigações\n• Responsabilidade civil\n• Família e sucessões\n\n2️⃣ **Direito Empresarial**\n• Direito societário\n• Contratos comerciais\n• Recuperação judicial\n\n3️⃣ **Direito Trabalhista**\n• Relações de trabalho\n• Demissões e acordos\n• Defesa em reclamações\n\n4️⃣ **Direito Imobiliário**\n• Compra e venda de imóveis\n• Contratos de locação\n• Regularização de documentos\n\n5️⃣ **Direito Tributário**\n• Planejamento tributário\n• Defesa fiscal\n\n6️⃣ **Direito de Família**\n• Divórcio e separação\n• Guarda de filhos\n• Pensão alimentícia\n• Partilha de bens\n\n📋 **Qual área lhe interessa mais?**';
        options = ['Direito Civil', 'Direito Empresarial', 'Direito Trabalhista', 'Direito Imobiliário', 'Direito Tributário', 'Direito de Família', 'Voltar'];
      }
      // Agendamento
      else if (lowerInput.includes('agendar') || lowerInput.includes('consulta') || lowerInput.includes('marcar') || lowerInput.includes('agendamento')) {
        responseText = '📅 **Agendamento de Consulta**\n\nPara agendar sua consulta inicial gratuita:\n\n📞 **Telefone:** (11) 3456-7890\n📧 **E-mail:** contato@silvaassociados.adv.br\n📍 **Endereço:** Av. Paulista, 1000 - São Paulo/SP\n\n🕐 **Horários:**\n• Seg a Sex: 9h às 18h\n• Sábados: 9h às 12h\n\n📋 **Como prefere agendar?**';
        options = ['Ligar agora', 'Enviar e-mail', 'Agendar via WhatsApp', 'Ver endereço no mapa'];
      }
      // Contato
      else if (lowerInput.includes('contato') || lowerInput.includes('telefone') || lowerInput.includes('whatsapp') || lowerInput.includes('email') || lowerInput.includes('endereço')) {
        responseText = '📞 **Informações de Contato**\n\n📱 **Telefones:**\n• Fixo: (11) 3456-7890\n• WhatsApp: (11) 98765-4321\n\n📧 **E-mail:** contato@silvaassociados.adv.br\n\n📍 **Endereço:**\nAv. Paulista, 1000 - Conjunto 1500\nBela Vista - São Paulo/SP\nCEP: 01310-100\n\n🕐 **Horários de Atendimento:**\n• Seg a Sex: 9h às 18h\n• Sábados: 9h às 12h\n\n📋 **Como prefere falar conosco?**';
        options = ['Ligar agora', 'Enviar WhatsApp', 'Enviar e-mail', 'Ver no mapa', 'Agendar consulta'];
      }
      // Preços e honorários
      else if (lowerInput.includes('preço') || lowerInput.includes('precos') || lowerInput.includes('honorário') || lowerInput.includes('honorarios') || lowerInput.includes('valor') || lowerInput.includes('custo')) {
        responseText = '💰 **Honorários e Consultas**\n\n**Consulta Inicial Gratuita** 🎉\nAvaliação detalhada do seu caso sem custo.\n\n**Honorários**\n• Definidos conforme complexidade\n• Conforme tabela OAB\n• Baseados no tempo dedicado\n• Total transparência\n\n📋 **Como proceder?**';
        options = ['Agendar consulta gratuita', 'Tabela de honorários', 'Falar com advogado', 'Dúvidas sobre valores'];
      }
      // Sobre o escritório
      else if (lowerInput.includes('sobre') || lowerInput.includes('escritório') || lowerInput.includes('quem') || lowerInput.includes('silva')) {
        responseText = '🏛️ **Sobre Silva & Associados**\n\n**Nossa História:**\n• 15+ anos de experiência\n• Fundado pelo Dr. João Silva\n• OAB/UF 123.456\n\n**Especialidades:**\n• Direito Civil e Empresarial\n• Formação USP e PUC-SP\n• Atuação em todo território nacional\n\n**Diferenciais:**\n• Ética e transparência\n• Atendimento personalizado\n• Compromisso com resultados\n\n📋 **Saiba mais:**';
        options = ['Conhecer equipe', 'Nossos diferenciais', 'Ver OAB', 'Agendar consulta'];
      }
      // Ajuda e menu principal
      else if (lowerInput.includes('ajuda') || lowerInput.includes('menu') || lowerInput.includes('opções') || lowerInput.includes('comando')) {
        responseText = '🤖 **Menu Principal - Como posso ajudar?**\n\n📋 **Áreas de Atuação:**\n• Direito Civil\n• Direito Empresarial\n• Direito Trabalhista\n• Direito Imobiliário\n• Direito Tributário\n• Direito de Família\n\n📅 **Serviços:**\n• Agendar consulta\n• Consultas online\n• Assessoria preventiva\n\n📞 **Contato:**\n• Telefones\n• WhatsApp\n• E-mail\n\n🕐 **Horários:**\n• Seg a Sex: 9h às 18h\n• Sábados: 9h às 12h\n\n📋 **Digite uma opção ou sua dúvida:**';
        options = ['Direito Civil', 'Agendar consulta', 'Falar com advogado', 'Contato', 'Horários', 'Honorários'];
      }
      // Casos específicos
      else if (lowerInput.includes('divórcio') || lowerInput.includes('separação') || lowerInput.includes('pensão')) {
        responseText = '👨‍👩‍👦 **Direito de Família**\n\nAtuamos com:\n• **Divórcio consensual e litigioso**\n• **Guarda compartilhada de filhos**\n• **Pensão alimentícia**\n• **Partilha de bens**\n• **Inventário e partilha**\n• **Alimentos provisionais**\n\n🎯 **Nossa abordagem:**\n• Humanizada e sensível\n• Foco no melhor interesse das crianças\n• Mediação familiar quando necessário\n\n📋 **Precisa de ajuda?**';
        options = ['Agendar consulta família', 'Falar com especialista', 'Outros assuntos', 'Voltar ao menu'];
      }
      else if (lowerInput.includes('trabalhista') || lowerInput.includes('empregado') || lowerInput.includes('demitido') || lowerInput.includes('demissão')) {
        responseText = '⚖️ **Direito Trabalhista**\n\nAtuamos para **trabalhadores:**\n• **Reclamações trabalhistas**\n• **Acordos coletivos**\n• **Assessoria preventiva**\n• **Defesa em reclamações**\n\nAtuamos para **empresas:**\n• **Processos demissionais**\n• **Acordos de trabalho**\n• **Compliance trabalhista**\n• **Treinamentos e palestras**\n\n🛡️ **Direitos do trabalhador:**\n• Verbas rescisórias\n• Estabilidade\n• Segurança no trabalho\n• Não discriminação\n\n📋 **Como podemos ajudar?**';
        options = ['Reclamação trabalhista', 'Demissão', 'Acordo coletivo', 'Assessoria preventiva', 'Voltar ao menu'];
      }
      else if (lowerInput.includes('imobiliário') || lowerInput.includes('imóvel') || lowerInput.includes('aluguel') || lowerInput.includes('compra') || lowerInput.includes('venda')) {
        responseText = '🏠 **Direito Imobiliário**\n\n**Para compradores:**\n• Análise de documentos\n• Due diligence imobiliária\n• Contratos de compra e venda\n• Registro de imóveis\n\n**Para vendedores:**\n• Elaboração de contratos\n• Análise de risco\n• Due diligence do vendedor\n\n**Para locadores:**\n• Contratos de locação\n• Ações de despejo\n• Recuperação de aluguéis\n• Regularização de imóveis\n\n📋 **Qual serviço precisa?**';
        options = ['Compra de imóvel', 'Venda de imóvel', 'Locação', 'Regularização', 'Ação de despejo', 'Voltar ao menu'];
      }
      else if (lowerInput.includes('empresa') || lowerInput.includes('sócio') || lowerInput.includes('abertura') || lowerInput.includes('contrato social')) {
        responseText = '💼 **Direito Empresarial**\n\n**Constituição de Empresas:**\n• Contrato social\n• Ltda\n• EIREI\n• MEI\n\n**Serviços oferecidos:**\n• Abertura de empresas\n• Elaboração de contratos sociais\n• Reorganização societária\n• Recuperação judicial\n• Dissolução societária\n• Assessoria societária\n\n**Compliance:**\n• Governança corporativa\n• Prevenção à lavagem de dinheiro\n• Regularização societária\n\n📋 **Precisa de ajuda?**';
        options = ['Abrir empresa', 'Reorganização', 'Dissolução', 'Assessoria', 'Voltar ao menu'];
      }
      // Despedida
      else if (lowerInput.includes('tchau') || lowerInput.includes('obrigado') || lowerInput.includes('valeu') || lowerInput.includes('encerrar') || lowerInput.includes('sair')) {
        responseText = '👋 **Obrigado por sua visita!**\n\nFoi um prazer ajudar você hoje!\n\n**Silva & Associados**\n📞 (11) 3456-7890\n📱 (11) 98765-4321\n📧 contato@silvaassociados.adv.br\n\n🌐 www.silvaassociados.adv.br\n\n📋 **Precisa de mais alguma coisa?**';
        options = ['Nova conversa', 'Falar com advogado', 'Agendar consulta', 'Ver nossos serviços'];
      }
      // Perguntas sobre processos
      else if (lowerInput.includes('processo') || lowerInput.includes('ação') || lowerInput.includes('juíz') || lowerInput.includes('tribunal') || lowerInput.includes('recurso')) {
        responseText = '⚖️ **Processos Jurídicos**\n\n**Fases do Processo:**\n1️⃣ **Petição inicial**\n2️⃣ **Contestação**\n3️⃣ **Instrução**\n4️⃣ **Sentença**\n5️⃣ **Recursos**\n6️⃣ **Cumprimento de sentença**\n\n**Áreas de atuação:**\n• Direito Processual Civil\n• Direito Processual do Trabalho\n• Direito Tributário\n• Recursos administrativos\n\n📋 **Sobre seu caso?**';
        options = ['Consulta sobre processo', 'Acompanhamento processual', 'Recursos', 'Execução de sentença', 'Voltar ao menu'];
      }
      // Perguntas sobre documentos
      else if (lowerInput.includes('documento') || lowerInput.includes('contrato') || lowerInput.includes('escritura') || lowerInput.includes('procuração')) {
        responseText = '📋 **Documentos e Contratos**\n\n**Elaboração de Contratos:**\n• Contratos civis e comerciais\n• Contratos de trabalho\n• Contratos de locação\n• Contratos de prestação de serviços\n\n**Análise Contratual:**\n• Due diligence de contratos\n• Identificação de riscos\n• Negociação de cláusulas\n\n**Documentos:**\n• Procurações e certidões\n• Escrituras públicas\n• Registro de contratos\n\n📋 **Qual documento precisa?**';
        options = ['Elaborar contrato', 'Analisar contrato', 'Procuração', 'Registro de documento', 'Voltar ao menu'];
      }
      // Perguntas gerais sobre advocacia
      else if (lowerInput.includes('advogado') || lowerInput.includes('oab') || lowerInput.includes('ética') || lowerInput.includes('sigilo')) {
        responseText = '⚖️ **Sobre a Advocacia**\n\n**OAB e Ética:**\n• Código de Ética e Disciplina da OAB\n• Sigilo profissional\n• Publicidade limitada\n• Proibição de publicidade\n\n**Nossos Compromissos:**\n• Atuação ética irrepreensível\n• Sigilo absoluto das informações\n• Transparência nos honorários\n• Comunicação clara e objetiva\n• Zelo profissional\n\n**Direitos do Cliente:**\n• Informações claras sobre o processo\n• Acesso aos documentos do caso\n• Confidencialidade garantida\n\n📋 **Precisa de mais informações?**';
        options = ['Código de Ética', 'Sigilo profissional', 'Direitos do cliente', 'Voltar ao menu'];
      }
      // Perguntas sobre prazos e custos
      else if (lowerInput.includes('prazo') || lowerInput.includes('custo') || lowerInput.includes('tempo') || lowerInput.includes('urgente')) {
        responseText = '⏰ **Prazos e Custos**\n\n**Informações sobre Prazos:**\n• Prazos processuais legais\n• Prazos contratuais\n• Prazos judiciais\n• Prazos decadenciais e prescricionais\n\n**Sobre Honorários:**\n• Contrato escrito com detalhamento\n• Forma de pagamento definida\n• Reajustes conforme contrato\n• Prestação de contas clara\n\n**Transparência:**\n• Todos os custos informados previamente\n• Orçamentos detalhados\n• Sem custos ocultos\n\n📋 **Como podemos ajudar?**';
        options = ['Informações sobre prazos', 'Contrato de honorários', 'Orçamento', 'Voltar ao menu'];
      }
      // Mensagem de agradecimento
      else if (lowerInput.includes('obrigado') || lowerInput.includes('grato') || lowerInput.includes('agradeço')) {
        responseText = '😊 **De nada!**\n\nFico feliz em ajudar!\n\nSe precisar de mais alguma coisa, estou aqui para você.\n\n**Silva & Associados**\nSempre à disposição!\n\n📋 **Posso ajudar em mais alguma coisa?**';
        options = ['Falar com advogado', 'Agendar consulta', 'Outras áreas', 'Encerrar chat'];
      }
      // Mensagem padrão para entrada não reconhecida
      else {
        responseText = '🤔 **Não entendi. Tente:**\n\n• "Áreas de atuação"\n• "Agendar consulta"\n• "Contato"\n• "Ajuda"\n• Ou digite "menu" para ver todas opções\n\nOu descreva sua dúvida em detalhes.';
        options = ['Áreas de atuação', 'Agendar consulta', 'Contato', 'Ajuda', 'Falar com advogado'];
      }

      addBotMessage(responseText, options);
      setIsTyping(false);
    }, 1200);
  };

  const handleOptionClick = (option: string) => {
    addUserMessage(option);
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      addUserMessage(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="Abrir chat"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
      </button>

      {/* Janela do chat */}
      <div className={`fixed bottom-6 right-6 z-40 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col transition-all duration-300 ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        {/* Header */}
        <div className="bg-blue-900 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5" />
            <span className="font-semibold">Assistente Silva & Associados</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-900 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'
                }`}
              >
                <div className="text-sm leading-relaxed">{message.text}</div>
                <div className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 p-3 rounded-2xl rounded-bl-sm border border-gray-200">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Opções rápidas */}
        {showOptions.length > 0 && (
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="grid grid-cols-2 gap-2">
              {showOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  className="text-xs bg-blue-50 text-blue-700 p-2 rounded-lg hover:bg-blue-100 transition-colors text-center font-medium"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-3 bg-white border-t border-gray-200 rounded-b-2xl">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Digite sua mensagem..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent text-sm"
              disabled={isTyping}
            />
            <button
              onClick={handleSendMessage}
              disabled={isTyping || !inputValue.trim()}
              className="bg-blue-900 text-white p-2 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}