import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import { Exercicio } from '../types';
import { Search, Plus, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ExercicioCard: React.FC<{ exercicio: Exercicio; onMenuToggle: (id: string) => void; activeMenu: string | null }> = ({ exercicio, onMenuToggle, activeMenu }) => {
  const difficultyColors = {
    Iniciante: 'bg-green-500/10 text-green-500',
    Intermediário: 'bg-orange-500/10 text-orange-500',
    Avançado: 'bg-red-500/10 text-red-500',
  };

  return (
    <div className="bg-card border rounded-lg overflow-hidden flex flex-col">
      <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${exercicio.imagem_url || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/27272a/404040?text=Gym+AI'})` }}></div>
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-foreground">{exercicio.nome}</h3>
          <div className="relative">
            <button onClick={() => onMenuToggle(exercicio.id)} className="p-2 rounded-full hover:bg-secondary">
              <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
            </button>
            <AnimatePresence>
              {activeMenu === exercicio.id && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-40 bg-popover rounded-md shadow-lg z-10 border"
                >
                  <ul className="py-1">
                    <li><a href="#" className="flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-accent"><Edit className="mr-3 h-4 w-4" />Editar</a></li>
                    <li><a href="#" className="flex items-center px-4 py-2 text-sm text-red-500 hover:bg-red-500/10"><Trash2 className="mr-3 h-4 w-4" />Excluir</a></li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex-grow">
          <p className="text-sm text-muted-foreground mb-3">{exercicio.equipamento}</p>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${difficultyColors[exercicio.nivel_dificuldade || 'Iniciante']}`}>
            {exercicio.nivel_dificuldade}
          </span>
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">{exercicio.grupo_muscular}</span>
        </div>
      </div>
    </div>
  );
};

const SkeletonCard: React.FC = () => (
  <div className="bg-card border rounded-lg overflow-hidden animate-pulse">
    <div className="h-40 bg-secondary"></div>
    <div className="p-4">
      <div className="h-6 bg-secondary rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-secondary rounded w-1/2 mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-5 bg-secondary rounded w-20"></div>
        <div className="h-5 bg-secondary rounded w-24"></div>
      </div>
    </div>
  </div>
);

const ExerciciosPage: React.FC = () => {
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const fetchExercicios = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('exercicios')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
        console.error("Error fetching exercicios:", error);
      } else {
        setExercicios(data);
      }
      setLoading(false);
    };

    fetchExercicios();
  }, []);

  const filteredExercicios = useMemo(() => {
    return exercicios.filter(ex =>
      ex.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.grupo_muscular?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [exercicios, searchTerm]);

  const toggleMenu = (id: string) => {
    setActiveMenu(activeMenu === id ? null : id);
  };

  return (
    <>
      <header className="flex flex-col md:flex-row items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-4 md:mb-0">Exercícios</h1>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar exercício..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border bg-background border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="flex items-center justify-center bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-primary/90 transition-colors">
            <Plus className="h-5 w-5 mr-2" />
            Adicionar Exercício
          </button>
        </div>
      </header>

      <main>
        {error && <p className="text-red-500">Erro ao carregar exercícios: {error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            filteredExercicios.map(ex => (
              <ExercicioCard key={ex.id} exercicio={ex} onMenuToggle={toggleMenu} activeMenu={activeMenu} />
            ))
          )}
        </div>
        {!loading && filteredExercicios.length === 0 && (
            <div className="text-center py-16 col-span-full">
                <p className="text-muted-foreground">Nenhum exercício encontrado.</p>
            </div>
        )}
      </main>
    </>
  );
};

export default ExerciciosPage;
