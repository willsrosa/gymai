import React from 'react';
import { Users, PieChart, TrendingUp, Zap } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import PlanDistributionChart from '../components/analytics/PlanDistributionChart';
import NewUsersChart from '../components/analytics/NewUsersChart';

const AnalyticsPage: React.FC = () => {
    // Mocked queries for stats that need more complex data structures
    const getAvgTrainings = async () => ({ value: '3.2', trend: '+0.5 vs. mês passado', trendDirection: 'up' as const });
    const getPeakTime = async () => ({ value: '18:00', trend: 'Horário de pico', trendDirection: 'up' as const });

    return (
        <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard 
                    title="Crescimento de Alunos" 
                    icon={Users} 
                    color="blue"
                    query={async () => ({ value: '+15', trend: "nos últimos 30 dias", trendDirection: 'up' as const })}
                />
                <StatsCard 
                    title="Média de Treinos/Semana" 
                    icon={TrendingUp} 
                    color="green"
                    query={getAvgTrainings}
                />
                <StatsCard 
                    title="Plano Mais Popular" 
                    icon={PieChart} 
                    color="orange"
                    query={async () => ({ value: 'Anual', trend: "45% dos alunos", trendDirection: 'up' as const })}
                />
                <StatsCard 
                    title="Horário de Pico" 
                    icon={Zap} 
                    color="purple"
                    query={getPeakTime}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-card p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold mb-4">Novos Alunos por Mês (Demonstrativo)</h3>
                    <div className="h-80">
                        <NewUsersChart />
                    </div>
                </div>
                <div className="lg:col-span-2 bg-card p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold mb-4">Distribuição de Planos</h3>
                    <div className="h-80">
                        <PlanDistributionChart />
                    </div>
                </div>
            </div>
            
            <div className="mt-8 bg-card p-6 rounded-lg border">
                <h3 className="text-lg font-semibold mb-4">Mais Funcionalidades em Breve</h3>
                <p className="text-muted-foreground">
                    Em breve, adicionaremos mais gráficos e métricas, como os exercícios mais populares,
                    taxa de retenção de alunos e muito mais. Para isso, precisaremos criar as tabelas
                    para registrar os treinos concluídos.
                </p>
            </div>
        </div>
    );
};

export default AnalyticsPage;
