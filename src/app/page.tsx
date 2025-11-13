// src/app/page.tsx
import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redireciona para /tarefas (sem /dashboard/)
  redirect('dashboard/atividades');

  return null;
}