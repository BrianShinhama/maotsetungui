"use client";

import React, { useState, useEffect } from 'react';
import { Leaf, Zap, Handshake, DollarSign, Users, Sun, Sparkles, Clock, Award, TrendingUp, Shield } from 'lucide-react';

// Dados da empresa
const companyData = {
  mission: 'Democratizar o acesso à energia limpa no Brasil.',
  vision: 'Ser líder em soluções de energia solar residencial até 2030.',
  stats: [
    { icon: Users, value: '500+', label: 'Clientes Atendidos', color: 'text-blue-600' },
    { icon: Award, value: '98%', label: 'Satisfação', color: 'text-green-600' },
    { icon: TrendingUp, value: '30%', label: 'Economia Média', color: 'text-yellow-600' },
    { icon: Shield, value: '10 anos', label: 'Garantia', color: 'text-purple-600' },
  ],
  values: [
    {
      icon: Leaf,
      title: 'Sustentabilidade',
      description: 'Compromisso com o planeta, oferecendo soluções que minimizam o impacto ambiental.',
      color: 'text-green-600',
      bgGradient: 'from-green-50 to-emerald-100',
    },
    {
      icon: Sparkles,
      title: 'Inovação',
      description: 'Pesquisa e desenvolvimento contínuos para entregar a tecnologia solar mais eficiente.',
      color: 'text-sky-500',
      bgGradient: 'from-sky-50 to-blue-100',
    },
    {
      icon: Handshake,
      title: 'Transparência',
      description: 'Clareza total em contratos, custos e desempenho dos projetos.',
      color: 'text-indigo-600',
      bgGradient: 'from-indigo-50 to-purple-100',
    },
    {
      icon: DollarSign,
      title: 'Custo-benefício',
      description: 'Oferecer a melhor economia a longo prazo sem comprometer a qualidade do equipamento.',
      color: 'text-yellow-600',
      bgGradient: 'from-yellow-50 to-orange-100',
    },
  ],
  team: [
    {
      name: 'Thiago Augusto de Paula Silva',
      role: 'CEO & Fundadora',
      bio: 'Visionária com 10 anos de experiência em gestão de projetos sustentáveis. Apaixonada por democratizar a energia limpa.',
      expertise: ['Gestão Estratégica', 'Sustentabilidade', 'Inovação'],
      image: 'https://placehold.co/150x150/059669/ffffff?text=ABS',
    },
    {
      name: 'Mao Tse Tong',
      role: 'CTO & Engenheiro Chefe',
      bio: 'Mestre em Engenharia Elétrica, focado em otimização e eficiência energética. Pioneiro em tecnologia solar.',
      expertise: ['Engenharia Solar', 'IoT', 'Eficiência Energética'],
      image: 'https://placehold.co/150x150/0284c7/ffffff?text=RM',
    },
    {
      name: 'Camila Pereira',
      role: 'CFO & Gestora Financeira',
      bio: 'Responsável por garantir que a energia limpa seja acessível a todos os brasileiros através de soluções financeiras criativas.',
      expertise: ['Finanças', 'Planejamento', 'Acessibilidade'],
      image: 'https://placehold.co/150x150/60a5fa/ffffff?text=CP',
    },
  ],
  timeline: [
    { year: '2020', event: 'Fundação da EcoInova', icon: Sparkles },
    { year: '2021', event: '100 instalações realizadas', icon: TrendingUp },
    { year: '2023', event: 'Expansão para 5 estados', icon: Award },
    { year: '2025', event: '500+ clientes satisfeitos', icon: Users },
  ],
};

// Componente: Estatísticas Animadas
const StatCard = ({ icon: Icon, value, label, color }) => {
  const [count, setCount] = useState(0);
  const targetValue = parseInt(value);

  useEffect(() => {
    if (isNaN(targetValue)) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetValue) {
        setCount(targetValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [targetValue]);

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-2 border-gray-100">
      <Icon className={`w-12 h-12 mb-3 ${color}`} strokeWidth={2.5} />
      <div className={`text-4xl font-black mb-2 ${color}`}>
        {isNaN(targetValue) ? value : count + (value.includes('%') ? '%' : '+')}
      </div>
      <div className="text-sm font-semibold text-gray-600 text-center">{label}</div>
    </div>
  );
};

// Componente: Card de Valor Premium
const ValueCard = ({ icon: Icon, title, description, color, bgGradient }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 border-2 border-gray-100 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Fundo gradiente animado */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
      
      {/* Círculos decorativos */}
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-white to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-2xl" />
      
      <div className="relative z-10 p-8">
        {/* Ícone com animação complexa */}
        <div className="mb-6 relative">
          <div
            className={`transition-all duration-700 ${
              isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
            }`}
          >
            <Icon className={`w-14 h-14 ${color}`} strokeWidth={2.5} />
          </div>
          {/* Glow effect */}
          <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700`} />
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
          {description}
        </p>

        {/* Barra decorativa */}
        <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-700 rounded-full" />
      </div>
    </div>
  );
};

// Componente: Card da Equipe com Flip 3D
const TeamCard = ({ name, role, bio, expertise, image }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-96 cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transition-all duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* FRENTE */}
        <div className="absolute w-full h-full backface-hidden">
          <div className="h-full bg-white rounded-2xl shadow-xl border-2 border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-500 flex flex-col">
            {/* Header com gradiente */}
            <div className="h-24 bg-gradient-to-br from-green-500 to-blue-600 relative">
              <div className="absolute inset-0 bg-black opacity-10" />
              <Sparkles className="absolute top-4 right-4 w-6 h-6 text-white opacity-50" />
            </div>

            {/* Foto centralizada */}
            <div className="flex flex-col items-center -mt-16 px-6 flex-1">
              <div className="relative">
                <img
                  className="w-32 h-32 rounded-full object-cover ring-4 ring-white shadow-xl"
                  src={image}
                  alt={name}
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/150x150/e5e7eb/4b5563?text=User';
                  }}
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-2.5 shadow-lg">
                  <Users className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mt-4 text-center">{name}</h3>
              <p className="text-green-600 font-semibold mb-4">{role}</p>

              {/* Expertise tags */}
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {expertise.slice(0, 2).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto mb-6 flex items-center text-sm text-gray-400 italic">
                <Sparkles className="w-4 h-4 mr-1" />
                Clique para saber mais
              </div>
            </div>
          </div>
        </div>

        {/* VERSO */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          <div className="h-full bg-gradient-to-br from-green-600 via-green-500 to-blue-600 rounded-2xl shadow-xl text-white p-8 flex flex-col justify-center relative overflow-hidden">
            {/* Padrão decorativo */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -ml-20 -mb-20 blur-3xl" />

            <div className="relative z-10">
              <Award className="w-12 h-12 mb-4 text-yellow-300" />
              <h3 className="text-2xl font-bold mb-2">{name}</h3>
              <p className="text-green-100 font-medium mb-4 text-sm">{role}</p>
              <p className="leading-relaxed mb-6 text-sm">{bio}</p>

              {/* Todas as expertises */}
              <div className="flex flex-wrap gap-2 mb-4">
                {expertise.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="text-xs text-green-200 italic mt-auto">
                ← Clique para voltar
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente: Timeline
const TimelineItem = ({ year, event, icon: Icon, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`flex items-center gap-4 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
      }`}
    >
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-lg">
          <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
        {index < companyData.timeline.length - 1 && (
          <div className="w-1 h-16 bg-gradient-to-b from-green-400 to-blue-500 opacity-30" />
        )}
      </div>
      <div className="flex-1 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow">
        <div className="text-2xl font-black text-green-600">{year}</div>
        <div className="text-gray-700 font-semibold">{event}</div>
      </div>
    </div>
  );
};

// Componente Principal
const App = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 font-sans antialiased">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrollY > 50
            ? 'bg-white shadow-xl py-3'
            : 'bg-white bg-opacity-95 backdrop-blur-md shadow-md py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div
              className={`transition-transform duration-700 ${
                scrollY > 50 ? 'rotate-180' : 'rotate-0'
              }`}
            >
              <Sun className="w-8 h-8 text-yellow-500" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              EcoInova
            </span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-gray-600 hover:text-green-600 font-semibold transition-colors">
              Início
            </a>
            <a href="#" className="text-green-600 font-bold border-b-2 border-green-600">
              Sobre Nós
            </a>
            <a href="#" className="text-gray-600 hover:text-green-600 font-semibold transition-colors">
              Soluções
            </a>
          </nav>
        </div>
      </header>

      <main className="pt-20">
        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-600 via-green-500 to-blue-600 text-white px-6">
          {/* Elementos decorativos animados */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-300 opacity-20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 opacity-20 rounded-full blur-3xl animate-pulse animation-delay-1000" />
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-300 opacity-10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight animate-fade-in-up">
              Revolucionando a
              <span className="block text-yellow-300">Energia Limpa</span>
              no Brasil
            </h1>
            <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto opacity-90 animate-fade-in-up animation-delay-300">
              Nossa Missão: <span className="font-bold text-yellow-300">{companyData.mission}</span>
            </p>
            <p className="text-lg italic mb-12 opacity-80 animate-fade-in-up animation-delay-600">
              Visão: {companyData.vision}
            </p>

            {/* Estatísticas no Hero */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in-up animation-delay-900">
              {companyData.stats.map((stat, idx) => (
                <StatCard key={idx} {...stat} />
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
              <div className="w-1 h-3 bg-white rounded-full" />
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-gray-800 text-center mb-4">
              Nossa <span className="text-green-600">Jornada</span>
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
              Conheça os marcos que nos trouxeram até aqui
            </p>

            <div className="max-w-2xl mx-auto space-y-4">
              {companyData.timeline.map((item, idx) => (
                <TimelineItem key={idx} {...item} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* VALORES */}
        <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-green-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-black text-gray-800 text-center mb-4">
              Valores <span className="text-green-600">Inegociáveis</span>
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
              Os pilares que guiam cada decisão e ação da EcoInova
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyData.values.map((value, idx) => (
                <ValueCard key={idx} {...value} />
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPE */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-black text-gray-800 text-center mb-4">
              Equipe <span className="text-green-600">Fundadora</span>
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Conheça as mentes visionárias por trás da revolução verde
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {companyData.team.map((member, idx) => (
                <TeamCard key={idx} {...member} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 px-6 overflow-hidden bg-gradient-to-br from-green-600 via-green-500 to-blue-600">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse animation-delay-1000" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
            <h2 className="text-5xl font-black mb-6">
              Pronto para a <span className="text-yellow-300">Mudança?</span>
            </h2>
            <p className="text-2xl mb-10 opacity-90">
              Junte-se à revolução da energia limpa e economize hoje mesmo
            </p>
            <button className="group relative px-10 py-5 bg-yellow-400 text-green-900 font-black rounded-full text-xl shadow-2xl hover:shadow-yellow-400/50 transition-all duration-500 transform hover:scale-110">
              <span className="flex items-center gap-3">
                <Zap className="w-6 h-6 group-hover:animate-pulse" />
                Orçamento Gratuito Agora!
              </span>
              <div className="absolute inset-0 rounded-full bg-yellow-300 opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-500" />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sun className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl font-black">EcoInova</span>
          </div>
          <p className="text-gray-400">
            &copy; 2025 EcoInova Ltda. | Sustentabilidade e Inovação para um futuro melhor
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }

        .animation-delay-900 {
          animation-delay: 0.9s;
          opacity: 0;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .transform-style-3d {
          transform-style: preserve-3d;
        }

        .backface-hidden {
          backface-visibility: hidden;
        }

        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default App;