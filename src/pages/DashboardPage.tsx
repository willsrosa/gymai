import React from 'react';
import { Users, UserCheck, TrendingUp, BarChart3 } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import EngagementChart from '../components/dashboard/EngagementChart';
import RecentAlunos from '../components/dashboard/RecentAlunos';
import { supabase } from '../lib/supabase';

const DashboardPage: React.FC = () => {

  const getTotalAlunos = async () => {
    const { count, error } = await supabase.from('alunos').select('*', { count: 'exact', head: true });
    return {
      value: count ?? 0,
      trend: "+5 este mês",
      trendDirection: 'up' as 'up' | 'down',
    }
  }

  const getAlunosAtivos = async () => {
    const { count, error } = await supabase.from('alunos').select('*', { count: 'exact', head: true }).eq('status', 'Ativo');
    return {
      value: count ?? 0,
      trend: "+2 esta semana",
      trendDirection: 'up' as 'up' | 'down',
    }
  }
  
  // Mocked queries for now
  const getTaxaEngajamento = async () => {
    return { value: '77.6%', trend: '-1.2% ontem', trendDirection: 'down' as 'up' | 'down' };
  }
  const getTreinosConcluidos = async () => {
    return { value: '5,890', trend: '+210 esta semana', trendDirection: 'up' as 'up' | 'down' };
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-6">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Total de Alunos" 
          icon={Users} 
          color="blue"
          query={getTotalAlunos}
        />
        <StatsCard 
          title="Alunos Ativos" 
          icon={UserCheck} 
          color="green"
          query={getAlunosAtivos}
        />
        <StatsCard 
          title="Taxa de Engajamento" 
          icon={TrendingUp} 
          color="orange"
          query={getTaxaEngajamento}
        />
        <StatsCard 
          title="Treinos Concluídos" 
          icon={BarChart3} 
          color="purple"
          query={getTreinosConcluidos}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Engajamento Semanal</h3>
          <div className="h-80">
            <EngagementChart />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Alunos Recentes</h3>
          <RecentAlunos />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
