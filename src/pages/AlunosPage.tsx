import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Aluno } from '../types';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';
import { Search, Plus, MoreHorizontal, ChevronLeft, ChevronRight, Edit, Eye, UserX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../components/ui/Modal';
import AlunoForm from '../components/alunos/AlunoForm';
import { useToast } from '../hooks/useToast';

const AlunosPage: React.FC = () => {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAluno, setEditingAluno] = useState<Aluno | null>(null);
  const { addToast } = useToast();
  const itemsPerPage = 8;

  const fetchAlunos = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
        .from('alunos')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        setError(error.message);
        addToast({ title: "Erro", description: "Não foi possível carregar os alunos.", type: "error" });
        console.error("Error fetching alunos:", error);
    } else {
        setAlunos(data);
    }
    setLoading(false);
  }, [addToast]);

  useEffect(() => {
    fetchAlunos();
  }, [fetchAlunos]);

  const filteredAlunos = useMemo(() => {
    return alunos.filter(aluno =>
      aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      aluno.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [alunos, searchTerm]);

  const paginatedAlunos = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAlunos.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAlunos, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAlunos.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const toggleMenu = (id: string) => {
    setActiveMenu(activeMenu === id ? null : id);
  };
  
  const handleOpenAddModal = () => {
    setEditingAluno(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (aluno: Aluno) => {
    setEditingAluno(aluno);
    setIsModalOpen(true);
    setActiveMenu(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAluno(null);
  };

  const handleSaveSuccess = () => {
    fetchAlunos();
    handleCloseModal();
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('pt-BR').format(new Date(dateString));
  }

  const SkeletonRow = () => (
    <tr className="border-b border-border animate-pulse">
        <td className="p-4">
            <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-secondary"></div>
                <div>
                    <div className="h-4 bg-secondary rounded w-32 mb-1"></div>
                    <div className="h-3 bg-secondary rounded w-48"></div>
                </div>
            </div>
        </td>
        <td className="p-4"><div className="h-6 w-16 bg-secondary rounded-full"></div></td>
        <td className="p-4"><div className="h-4 w-20 bg-secondary rounded"></div></td>
        <td className="p-4"><div className="h-4 w-24 bg-secondary rounded"></div></td>
        <td className="p-4 text-right"><div className="h-8 w-8 bg-secondary rounded-full inline-block"></div></td>
    </tr>
  );

  return (
    <>
      <header className="flex flex-col md:flex-row items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-4 md:mb-0">Alunos</h1>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar aluno..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border bg-background border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button 
            onClick={handleOpenAddModal}
            className="flex items-center justify-center bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Adicionar Aluno
          </button>
        </div>
      </header>

      <main className="bg-card rounded-xl border overflow-hidden">
        {error && <p className="text-red-500 p-4">Erro ao carregar alunos: {error}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/50">
              <tr>
                <th className="p-4 font-semibold text-muted-foreground">NOME</th>
                <th className="p-4 font-semibold text-muted-foreground">STATUS</th>
                <th className="p-4 font-semibold text-muted-foreground">PLANO</th>
                <th className="p-4 font-semibold text-muted-foreground">DATA DE INSCRIÇÃO</th>
                <th className="p-4 font-semibold text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: itemsPerPage }).map((_, i) => <SkeletonRow key={i} />)
              ) : (
                paginatedAlunos.map((aluno) => (
                  <tr key={aluno.id} className="border-b border-border last:border-b-0 hover:bg-accent transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img src={aluno.avatar_url || `https://i.pravatar.cc/150?u=${aluno.id}`} alt={aluno.nome} className="h-10 w-10 rounded-full object-cover" />
                        <div>
                          <p className="font-semibold text-foreground">{aluno.nome}</p>
                          <p className="text-sm text-muted-foreground">{aluno.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={cn(
                        "px-2 py-1 text-xs font-semibold rounded-full",
                        aluno.status === 'Ativo' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                      )}>
                        {aluno.status}
                      </span>
                    </td>
                    <td className="p-4 text-foreground">{aluno.plano}</td>
                    <td className="p-4 text-foreground">{formatDate(aluno.data_inscricao)}</td>
                    <td className="p-4 text-right">
                      <div className="relative">
                        <button onClick={() => toggleMenu(aluno.id)} className="p-2 rounded-full hover:bg-secondary">
                          <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
                        </button>
                        <AnimatePresence>
                          {activeMenu === aluno.id && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="absolute right-0 mt-2 w-48 bg-popover rounded-md shadow-lg z-10 border"
                            >
                              <ul className="py-1">
                                <li><button onClick={() => handleOpenEditModal(aluno)} className="w-full text-left flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-accent"><Edit className="mr-3 h-4 w-4"/>Editar</button></li>
                                <li><button className="w-full text-left flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-accent"><Eye className="mr-3 h-4 w-4"/>Ver Detalhes</button></li>
                                <li><button className="w-full text-left flex items-center px-4 py-2 text-sm text-red-500 hover:bg-red-500/10"><UserX className="mr-3 h-4 w-4"/>Desativar</button></li>
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {!loading && paginatedAlunos.length === 0 && (
            <div className="text-center py-16">
                <p className="text-muted-foreground">Nenhum aluno encontrado.</p>
            </div>
        )}

        <div className="flex items-center justify-between p-4 border-t">
          <span className="text-sm text-muted-foreground">
            Página {currentPage} de {totalPages}
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </main>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingAluno ? 'Editar Aluno' : 'Adicionar Novo Aluno'}>
        <AlunoForm
          aluno={editingAluno}
          onSuccess={handleSaveSuccess}
          onCancel={handleCloseModal}
        />
      </Modal>
    </>
  );
};

export default AlunosPage;
