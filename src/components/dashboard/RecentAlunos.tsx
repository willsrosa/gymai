import React, { useState, useEffect } from 'react';
import { Aluno } from '../../types';
import { supabase } from '../../lib/supabase';

const RecentAlunos: React.FC = () => {
  const [recentAlunos, setRecentAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentAlunos = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('alunos')
            .select('*')
            .order('data_inscricao', { ascending: false })
            .limit(5);
        
        if (data) {
            setRecentAlunos(data);
        }
        setLoading(false);
    };
    fetchRecentAlunos();
  }, []);

  const SkeletonItem = () => (
    <div className="flex items-center space-x-3 animate-pulse">
        <div className="h-10 w-10 rounded-full bg-secondary"></div>
        <div className="flex-1 min-w-0">
            <div className="h-4 bg-secondary rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-secondary rounded w-full"></div>
        </div>
        <div className="h-5 w-16 bg-secondary rounded"></div>
    </div>
  );

  return (
    <div className="space-y-4">
      {loading ? (
        Array.from({ length: 5 }).map((_, i) => <SkeletonItem key={i} />)
      ) : (
        recentAlunos.map(aluno => (
          <div key={aluno.id} className="flex items-center space-x-3">
            <img src={aluno.avatar_url || `https://i.pravatar.cc/150?u=${aluno.id}`} alt={aluno.nome} className="h-10 w-10 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{aluno.nome}</p>
              <p className="text-xs text-muted-foreground truncate">{aluno.email}</p>
            </div>
            <span className="text-xs font-medium text-green-500">{aluno.plano}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default RecentAlunos;
