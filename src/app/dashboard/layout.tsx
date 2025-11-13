"use client"; // Necessário para o usePathname

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconGrid,
  IconMap,
  IconCheckSquare,
  IconActivity,
  IconBox,
  IconCloud
} from '../components/icons'; // Ajuste o caminho se necessário

// Definição dos links da navegação
const navLinks = [
  { name: 'Painel Controle', href: '/painel', icon: IconGrid },
  { name: 'Minhas Plantações', href: '/plantacoes', icon: IconMap },
  { name: 'Tarefas Pendentes', href: '/tarefas', icon: IconCheckSquare },
  { name: 'Atividades Recente', href: '/atividades', icon: IconActivity },
  { name: 'Materiais', href: '/materiais', icon: IconBox },
  { name: 'Previsão Climática', href: '/previsao', icon: IconCloud },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-lime-50 font-sans">
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-green-800 text-white p-6 flex flex-col flex-shrink-0">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Sement IA</h1>
          <span className="text-sm text-green-200">Agricultura Inteligente</span>
        </div>
        
        <nav>
          <ul className="space-y-2">
            {navLinks.map((link) => {
              // A imagem original mostra "Previsão Climática" como ativo
              // Mas em um app real, você usaria o pathname.
              // Vamos usar o pathname para uma navegação funcional.
              const isActive = pathname.startsWith(link.href);
              
              // Para replicar a imagem *exatamente*, você pode descomentar a linha abaixo:
              // const isActive = link.name === 'Previsão Climática';

              return (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className={`flex items-center space-x-3 p-2 rounded-md ${
                      isActive
                        ? 'bg-green-700 font-medium' // Estilo ativo
                        : 'text-gray-200 hover:bg-green-700' // Estilo padrão
                    }`}
                  >
                    <link.icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* ===== Conteúdo da Página ===== */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}