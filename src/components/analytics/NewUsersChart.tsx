import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../../hooks/useTheme';

const NewUsersChart: React.FC = () => {
  const { theme } = useTheme();
  
  const mockData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    values: [20, 45, 28, 55, 42, 65, 58, 72, 60, 85, 78, 92]
  };

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: mockData.labels,
      axisLine: {
        lineStyle: {
          color: theme === 'dark' ? '#4A5568' : '#D1D5DB'
        }
      },
      axisLabel: {
        color: theme === 'dark' ? '#A0AEC0' : '#4B5563'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: true,
        lineStyle: {
          color: theme === 'dark' ? '#4A5568' : '#D1D5DB'
        }
      },
      splitLine: {
        lineStyle: {
          color: theme === 'dark' ? '#2D3748' : '#E5E7EB'
        }
      },
      axisLabel: {
        color: theme === 'dark' ? '#A0AEC0' : '#4B5563'
      }
    },
    series: [
      {
        name: 'Novos Alunos',
        type: 'line',
        stack: 'Total',
        smooth: true,
        data: mockData.values,
        areaStyle: {
          opacity: 0.2,
          color: '#3b82f6'
        },
        itemStyle: {
          color: '#3b82f6'
        },
        lineStyle: {
          width: 3
        }
      }
    ],
    responsive: true,
    maintainAspectRatio: false,
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default NewUsersChart;
