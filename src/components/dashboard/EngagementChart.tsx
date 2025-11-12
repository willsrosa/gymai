import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useTheme } from '../../hooks/useTheme';

const EngagementChart: React.FC = () => {
  const { theme } = useTheme();

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        axisTick: {
          alignWithLabel: true
        },
        axisLine: {
          lineStyle: {
            color: theme === 'dark' ? '#4A5568' : '#D1D5DB'
          }
        },
        axisLabel: {
          color: theme === 'dark' ? '#A0AEC0' : '#4B5563'
        }
      }
    ],
    yAxis: [
      {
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
      }
    ],
    series: [
      {
        name: 'Treinos Concluídos',
        type: 'bar',
        barWidth: '60%',
        data: [120, 200, 150, 80, 70, 110, 130],
        itemStyle: {
          color: '#3b82f6',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ],
    responsive: true,
    maintainAspectRatio: false,
  };

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default EngagementChart;
