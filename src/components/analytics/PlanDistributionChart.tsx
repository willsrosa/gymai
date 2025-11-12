import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../../hooks/useTheme';
import { supabase } from '../../lib/supabase';
import { Loader2 } from 'lucide-react';

const PlanDistributionChart: React.FC = () => {
  const { theme } = useTheme();
  const [chartData, setChartData] = useState<{ value: number; name: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlanData = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('alunos')
        .select('plano');

      if (error) {
        console.error("Error fetching plan data:", error);
        setLoading(false);
        return;
      }

      const counts = data.reduce((acc, aluno) => {
        const plan = aluno.plano || 'N/A';
        acc[plan] = (acc[plan] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const formattedData = Object.entries(counts).map(([name, value]) => ({
        name,
        value,
      }));
      
      setChartData(formattedData);
      setLoading(false);
    };

    fetchPlanData();
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      top: 'center',
      textStyle: {
        color: theme === 'dark' ? '#A0AEC0' : '#4B5563'
      }
    },
    series: [
      {
        name: 'Distribuição de Planos',
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['70%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: theme === 'dark' ? '#1f2937' : '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '20',
            fontWeight: 'bold',
            color: theme === 'dark' ? '#fff' : '#000'
          }
        },
        labelLine: {
          show: false
        },
        data: chartData,
      }
    ],
    color: ['#3b82f6', '#10b981', '#f97316', '#8b5cf6'],
    responsive: true,
    maintainAspectRatio: false,
  };

  if (loading) {
    return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default PlanDistributionChart;
