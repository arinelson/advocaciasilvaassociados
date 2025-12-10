'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Scale, Users, Briefcase, Shield, ChevronRight, MessageCircle, ArrowRight, Star, CheckCircle, Clock, Award } from 'lucide-react';
import Link from 'next/link';
import Chatbot from '@/components/Chatbot';
import { Suspense } from 'react';

// Componente de Loading
function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-blue-900 font-medium">Carregando...</p>
      </div>
    </div>
  );
}

// Componente de Skeleton para cards
function CardSkeleton() {
  return (
    <div className="bg-white p-6 lg:p-8 rounded-2xl border border-gray-100 animate-pulse">
      <div className="w-12 h-12 bg-gray-200 rounded-xl mb-6"></div>
      <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Simular carregamento rápido
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0 group">
              <h1 className={`text-2xl lg:text-3xl font-serif transition-colors duration-300 ${isScrolled ? 'text-blue-900' : 'text-blue-900'} group-hover:text-yellow-700`}>
                Silva & Associados
              </h1>
              <p className={`text-xs lg:text-sm font-medium transition-colors duration-300 ${isScrolled ? 'text-yellow-700' : 'text-yellow-600'}`}>
                Advocacia e Consultoria Jurídica
              </p>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-900 transition-all duration-300 font-medium hover:scale-105">Início</a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-900 transition-all duration-300 font-medium hover:scale-105">Sobre</a>
              <a href="#areas" className="text-gray-700 hover:text-blue-900 transition-all duration-300 font-medium hover:scale-105">Áreas de Atuação</a>
              <a href="#diferenciais" className="text-gray-700 hover:text-blue-900 transition-all duration-300 font-medium hover:scale-105">Diferenciais</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-900 transition-all duration-300 font-medium hover:scale-105">Contato</a>
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-lg transition-all duration-300 ${isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md rounded-b-2xl mt-2">
              <nav className="flex flex-col space-y-4 px-4">
                <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors font-medium py-2">Início</a>
                <a href="#sobre" className="text-gray-700 hover:text-blue-900 transition-colors font-medium py-2">Sobre</a>
                <a href="#areas" className="text-gray-700 hover:text-blue-900 transition-colors font-medium py-2">Áreas de Atuação</a>
                <a href="#diferenciais" className="text-gray-700 hover:text-blue-900 transition-colors font-medium py-2">Diferenciais</a>
                <a href="#contato" className="text-gray-700 hover:text-blue-900 transition-colors font-medium py-2">Contato</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="text-white">
              <div className="inline-flex items-center px-4 py-2 bg-yellow-600/20 rounded-full mb-6 backdrop-blur-sm border border-yellow-600/30">
                <Star className="w-4 h-4 mr-2 text-yellow-400" />
                <span className="text-sm font-medium text-yellow-100">Excelência Jurídica Reconhecida</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
                Defesa Estratégica em
                <span className="block text-yellow-400">Direito Civil e Empresarial</span>
              </h2>
              
              <p className="text-lg lg:text-xl mb-8 text-blue-100 leading-relaxed max-w-lg">
                Atuação especializada com compromisso ético, técnica jurídica apurada e 
                atenção detalhada às necessidades de cada cliente.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#contato"
                  className="group inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white font-semibold rounded-xl hover:from-yellow-700 hover:to-yellow-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Agendar Consulta
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#areas"
                  className="group inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-300 backdrop-blur-sm hover:scale-105"
                >
                  Conhecer Áreas
                  <ChevronRight className="ml-2 h-5 w-5" />
                </a>
              </div>
              
              <div className="flex flex-wrap gap-6 text-sm text-blue-200">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  <span>Atendimento Personalizado</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-2 text-yellow-400" />
                  <span>15+ Anos de Experiência</span>
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-blue-400" />
                  <span>100% Conformidade Ética</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative w-full h-80 sm:h-96 lg:h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-2xl lg:rounded-3xl shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-blue-900 rounded-2xl lg:rounded-3xl shadow-2xl transform -rotate-3 hover:-rotate-6 transition-transform duration-500"></div>
                <div className="absolute inset-4 lg:inset-8 bg-gradient-to-br from-blue-900/90 to-blue-800/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-2xl flex items-center justify-center">
                  <Scale className="w-20 h-20 lg:w-32 lg:h-32 text-yellow-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
              <Users className="w-4 h-4 mr-2 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Sobre o Escritório</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">Excelência e Tradição Jurídica</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 to-yellow-700 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="relative w-full h-64 sm:h-80 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl lg:rounded-3xl shadow-2xl transform -rotate-2"></div>
                <div className="absolute inset-2 lg:inset-4 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-2xl lg:rounded-3xl shadow-2xl transform rotate-2"></div>
                <div className="absolute inset-4 lg:inset-8 bg-gradient-to-br from-blue-900/90 to-blue-800/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-2xl flex items-center justify-center">
                  <Users className="w-16 h-16 lg:w-24 lg:h-24 text-yellow-400" />
                </div>
              </div>
              
              {/* Stats Cards */}
              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 bg-white rounded-xl shadow-xl p-4 lg:p-6 border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-blue-900">15+</div>
                  <div className="text-sm text-gray-600">Anos de Experiência</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6 lg:space-y-8">
              <div>
                <h3 className="text-2xl lg:text-3xl font-serif text-blue-900 mb-4">Dr. João Silva</h3>
                <div className="flex items-center gap-4 mb-6">
                  <span className="inline-flex items-center px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
                    OAB/UF 123.456
                  </span>
                  <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    Especialista em Direito Civil
                  </span>
                </div>
              </div>
              
              <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
                <p>
                  Com mais de 15 anos de experiência, o Dr. João Silva é especialista em Direito Civil 
                  e Empresarial, com formação pela <strong>Universidade de São Paulo</strong> e pós-graduação em 
                  Direito Processual Civil pela <strong>Pontifícia Universidade Católica</strong>.
                </p>
                
                <p>
                  Atuando com dedicação exclusiva à advocacia, tem como missão proporcionar 
                  soluções jurídicas eficientes e personalizadas, sempre pautadas pela ética, 
                  transparência e compromisso com os melhores resultados para seus clientes.
                </p>
                
                <p>
                  O escritório conta com equipe qualificada e estrutura moderna para atender 
                  clientes em todo o território nacional, combinando tradição e inovação 
                  na prestação de serviços jurídicos.
                </p>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Atuação Ética</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Transparência</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Compromisso</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section id="areas" className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-4">
              <Briefcase className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-900">Áreas de Atuação</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">Soluções Jurídicas Completas</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 to-yellow-700 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              Atuação especializada nas principais áreas do direito com equipe qualificada 
              e atualizada para oferecer o melhor atendimento aos nossos clientes.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito Civil</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Contratos, responsabilidade civil, direito das obrigações, família e sucessões. 
                Atuação consultiva e contenciosa com foco na prevenção de litígios.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito Empresarial</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Direito societário, contratos comerciais, recuperação judicial, reorganização 
                societária e assessoria preventiva para empresas.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito Trabalhista</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Relações de trabalho, demissões, acordos coletivos, assessoria preventiva 
                e defesa em reclamações trabalhistas.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito Imobiliário</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Compra e venda de imóveis, usucapião, regularização de documentos, 
                contratos de locação e direito de construção.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito Tributário</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Planejamento tributário, defesa em autuações fiscais, recuperação de 
                tributos e consultoria preventiva.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Scale className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-400" />
              </div>
              <h3 className="text-xl font-serif text-blue-900 mb-4 group-hover:text-yellow-700 transition-colors">Direito de Família</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Divórcio, guarda de filhos, pensão alimentícia, partilha de bens e 
                inventário com abordagem humanizada.
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-yellow-700 transition-colors">
                Saiba mais
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-20 lg:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-4">
              <Award className="w-4 h-4 mr-2 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-900">Nossos Diferenciais</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">Por Que Escolher Silva & Associados</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 to-yellow-700 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              Compromisso com excelência, ética e resultados que fazem a diferença na vida 
              de nossos clientes.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="group text-center">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="w-8 h-8 lg:w-10 lg:h-10 text-yellow-400" />
              </div>
              <h3 className="text-lg lg:text-xl font-serif text-blue-900 mb-3 group-hover:text-yellow-700 transition-colors">Ética e Transparência</h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                Atuação pautada pelos mais altos padrões éticos e total transparência 
                na comunicação com os clientes.
              </p>
            </div>
            
            <div className="group text-center">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Users className="w-8 h-8 lg:w-10 lg:h-10 text-yellow-400" />
              </div>
              <h3 className="text-lg lg:text-xl font-serif text-blue-900 mb-3 group-hover:text-yellow-700 transition-colors">Atendimento Personalizado</h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                Cada caso é único. Oferecemos atenção individualizada e soluções 
                sob medida para suas necessidades.
              </p>
            </div>
            
            <div className="group text-center">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Briefcase className="w-8 h-8 lg:w-10 lg:h-10 text-yellow-400" />
              </div>
              <h3 className="text-lg lg:text-xl font-serif text-blue-900 mb-3 group-hover:text-yellow-700 transition-colors">Especialização</h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                Equipe especializada nas principais áreas do direito com constante 
                atualização e capacitação.
              </p>
            </div>
            
            <div className="group text-center">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Scale className="w-8 h-8 lg:w-10 lg:h-10 text-yellow-400" />
              </div>
              <h3 className="text-lg lg:text-xl font-serif text-blue-900 mb-3 group-hover:text-yellow-700 transition-colors">Resultados</h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                Foco na resolução eficiente dos conflitos e na proteção dos 
                interesses de nossos clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
              <MessageCircle className="w-4 h-4 mr-2 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Entre em Contato</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif text-blue-900 mb-4">Vamos Conversar Sobre Seu Caso</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-600 to-yellow-700 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              Nossa equipe está pronta para oferecer a assessoria jurídica que você precisa. 
              Entre em contato e agende sua consulta.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <form className="space-y-6 bg-white p-6 lg:p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                    placeholder="(11) 98765-4321"
                  />
                </div>
                
                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all resize-none"
                    placeholder="Descreva brevemente sua necessidade..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-semibold rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  Enviar Mensagem
                  <ArrowRight className="inline-block ml-2 h-5 w-5" />
                </button>
              </form>
            </div>
            
            <div className="space-y-8">
              <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-xl border border-gray-100">
                <h3 className="text-xl lg:text-2xl font-serif text-blue-900 mb-6">Informações de Contato</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Telefone</p>
                      <p className="text-gray-600">(11) 3456-7890</p>
                      <p className="text-gray-600">(11) 98765-4321</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">E-mail</p>
                      <p className="text-gray-600">contato@silvaassociados.adv.br</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Endereço</p>
                      <p className="text-gray-600">
                        Av. Paulista, 1000 - Conjunto 1500<br />
                        Bela Vista - São Paulo/SP<br />
                        CEP: 01310-100
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 lg:p-8 rounded-2xl shadow-xl text-white">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-yellow-400 mr-3" />
                  <h3 className="text-xl font-semibold">Horário de Atendimento</h3>
                </div>
                <p className="text-blue-100 leading-relaxed">
                  Segunda a Sexta: 9h às 18h<br />
                  Sábados: 9h às 12h
                </p>
              </div>
              
              <div>
                <a
                  href="https://wa.me/5511987654321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-serif mb-4 text-yellow-400">Silva & Associados</h3>
              <p className="text-blue-200 text-sm lg:text-base leading-relaxed mb-6">
                Advocacia e Consultoria Jurídica especializada com 
                compromisso ético e excelência profissional.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <MapPin className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-yellow-400">Links Úteis</h4>
              <ul className="space-y-3 text-sm lg:text-base">
                <li>
                  <Link href="/politica-privacidade" className="text-blue-200 hover:text-yellow-400 transition-colors">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/termos-uso" className="text-blue-200 hover:text-yellow-400 transition-colors">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/lgpd" className="text-blue-200 hover:text-yellow-400 transition-colors">
                    LGPD - Lei Geral de Proteção de Dados
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6 text-yellow-400">Informações</h4>
              <p className="text-blue-200 text-sm lg:text-base mb-2">
                OAB/UF 123.456
              </p>
              <p className="text-blue-200 text-sm lg:text-base">
                © 2024 Silva & Associados. Todos os direitos reservados.
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-700 mt-8 lg:mt-12 pt-8 lg:pt-12">
            <p className="text-blue-200 text-sm text-center leading-relaxed">
              Este site está em conformidade com o Código de Ética e Disciplina da OAB 
              e com a Lei Geral de Proteção de Dados (LGPD).
            </p>
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}