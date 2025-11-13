import React from 'react';
import { IconSearch, IconPerson } from '../../components/icons';

// Dados de exemplo
const activities = [
  { id: 1, data: '13/12/2025', talhao: 'Talhão 1', atividade: 'Aplicação de fertilizante foliar', responsavel: 'João (Operador 1)', status: 'Concluído' },
  { id: 2, data: '20/12/2025', talhao: 'Talhão 2', atividade: 'Monitoramento de pragas', responsavel: 'Maria (Técnica)', status: 'Pendente' },
  { id: 3, data: '27/12/2025', talhao: 'Talhão 3', atividade: 'Irrigação programada', responsavel: 'Sistema automático', status: 'Concluído' },
  { id: 4, data: '04/12/2025', talhao: 'Talhão 4', atividade: 'Análise de solo', responsavel: 'Laboratório parceiro', status: 'Em análise' },
];

// Componente de Badge de Status
const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'Concluído':
      return <span className="px-3 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-full">Concluído</span>;
    case 'Pendente':
      return <span className="px-3 py-1 text-xs font-medium text-yellow-800 bg-yellow-100 rounded-full">Pendente</span>;
    case 'Em análise':
      return <span className="px-3 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-full">Em análise</span>;
    default:
      return <span className="px-3 py-1 text-xs font-medium text-gray-800 bg-gray-100 rounded-full">{status}</span>;
  }
};

export default function AtividadesPage() {
  return (
    <>
      {/* Header da Página */}
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-800">Atividades Recente</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
          <div className="p-3 bg-gray-200 rounded-full text-gray-600">
            <IconPerson className="w-5 h-5" />
          </div>
        </div>
      </header>

      {/* Tabela de Atividades */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <table className="w-full min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Talhão</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Atividade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responsável</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {activities.map((activity) => (
              <tr key={activity.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{activity.data}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{activity.talhao}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{activity.atividade}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{activity.responsavel}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={activity.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}