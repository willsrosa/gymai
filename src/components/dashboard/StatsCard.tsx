import React, { useState, useEffect } from 'react';
import { LucideProps, ArrowUp, ArrowDown, Users, UserCheck, TrendingUp, BarChart3 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { supabase } from '../../lib/supabase';

interface StatsCardProps {
  title: string;
  icon: React.ElementType<LucideProps>;
  color: 'blue' | 'green' | 'orange' | 'purple';
  query: () => Promise<{ value: string | number; trend: string; trendDirection?: 'up' | 'down' }>;
}

const colorClasses = {
  blue: 'bg-blue-500/10 text-blue-500',
  green: 'bg-green-500/10 text-green-500',
  orange: 'bg-orange-500/10 text-orange-500',
  purple: 'bg-purple-500/10 text-purple-500',
};

const StatsCard: React.FC<StatsCardProps> = ({ title, icon: Icon, color, query }) => {
  const [data, setData] = useState<{ value: string | number; trend: string; trendDirection?: 'up' | 'down' } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await query();
      setData(result);
      setLoading(false);
    };
    fetchData();
  }, [query]);

  if (loading || !data) {
    return (
        <div className="bg-card p-6 rounded-lg border animate-pulse">
            <div className="flex items-center justify-between mb-4">
                <div className="h-4 bg-secondary rounded w-2/3"></div>
                <div className="p-2 rounded-md h-9 w-9 bg-secondary"></div>
            </div>
            <div>
                <div className="h-8 bg-secondary rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-secondary rounded w-1/2"></div>
            </div>
        </div>
    );
  }
  
  const { value, trend, trendDirection = 'up' } = data;
  const TrendIcon = trendDirection === 'up' ? ArrowUp : ArrowDown;
  const trendColor = trendDirection === 'up' ? 'text-green-500' : 'text-red-500';

  return (
    <div className="bg-card p-6 rounded-lg border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={cn("p-2 rounded-md", colorClasses[color])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold">{value}</p>
        <div className="flex items-center text-xs text-muted-foreground mt-1">
          <TrendIcon className={cn("h-3 w-3 mr-1", trendColor)} />
          <span className={cn("font-semibold mr-1", trendColor)}>{trend.split(' ')[0]}</span>
          <span>{trend.substring(trend.indexOf(' ') + 1)}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
