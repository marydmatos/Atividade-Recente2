import React from 'react';
import { IconSearch, IconPerson, IconPlus } from '../../components/icons';

// Dados de exemplo
const tasks = [
  { id: 1, title: 'Aplicar Fertilizante NPK', details: 'Talhão 1 - Hoje às 15h' },
  { id: 2, title: 'Monitoramento de pragas', details: 'Talhão 2 - Amanhã' },
  { id: 3, title: 'Monitoramento de pragas', details: 'Talhão 3 - Até 10/12' },
  { id: 4, title: 'Monitoramento de pragas', details: 'Talhão 4 - Após a demanda de produtos' },
];

export default function TarefasPage() {
  return (
    <>
      {/* Header da Página */}
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-800">Tarefas Pendentes</h2>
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

      {/* Card de Tarefas */}
      <div className="bg-white rounded-lg shadow-sm border border-green-200 p-6">
        <ul className="space-y-5">
          {tasks.map((task, index) => (
            <li key={task.id} className="flex flex-col">
              <div className="flex items-start space-x-4">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-5 w-5 text-green-600 rounded mt-1 border-gray-300 focus:ring-green-500" 
                />
                <div className="flex flex-col">
                  <span className="text-lg font-medium text-gray-800">{task.title}</span>
                  <span className="text-sm text-gray-500">{task.details}</span>
                </div>
              </div>
              {index < tasks.length - 1 && <hr className="mt-4 border-gray-200" />}
            </li>
          ))}
        </ul>
        
        <button className="flex items-center space-x-2 text-green-600 font-medium mt-6 hover:text-green-700">
          <IconPlus className="w-5 h-5" />
          <span>Adicionar Tarefa</span>
        </button>
      </div>
    </>
  );
}