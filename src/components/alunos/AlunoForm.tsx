import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Aluno } from '../../types';
import { useToast } from '../../hooks/useToast';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Loader2 } from 'lucide-react';

interface AlunoFormProps {
  aluno: Aluno | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const AlunoForm: React.FC<AlunoFormProps> = ({ aluno, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    plano: 'Mensal' as Aluno['plano'],
    status: 'Ativo' as Aluno['status'],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (aluno) {
      setFormData({
        nome: aluno.nome,
        email: aluno.email,
        plano: aluno.plano || 'Mensal',
        status: aluno.status,
      });
    } else {
        setFormData({
            nome: '',
            email: '',
            plano: 'Mensal',
            status: 'Ativo',
        });
    }
  }, [aluno]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (aluno) {
        // Update
        const { error } = await supabase
          .from('alunos')
          .update({
            nome: formData.nome,
            email: formData.email,
            plano: formData.plano,
            status: formData.status,
          })
          .eq('id', aluno.id);

        if (error) throw error;
        addToast({ title: "Sucesso!", description: "Aluno atualizado com sucesso.", type: "success" });
      } else {
        // Create
        const { error } = await supabase
          .from('alunos')
          .insert([{
            nome: formData.nome,
            email: formData.email,
            plano: formData.plano,
            status: formData.status,
            data_inscricao: new Date().toISOString(),
          }]);
        
        if (error) throw error;
        addToast({ title: "Sucesso!", description: "Novo aluno adicionado com sucesso.", type: "success" });
      }
      onSuccess();
    } catch (error: any) {
      console.error("Error saving aluno:", error);
      addToast({ title: "Erro", description: error.message || "Não foi possível salvar o aluno.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-muted-foreground mb-1">Nome Completo</label>
        <Input
          id="nome"
          name="nome"
          type="text"
          value={formData.nome}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
            <label htmlFor="plano" className="block text-sm font-medium text-muted-foreground mb-1">Plano</label>
            <Select
                id="plano"
                name="plano"
                value={formData.plano || ''}
                onChange={handleChange}
            >
                <option value="Mensal">Mensal</option>
                <option value="Trimestral">Trimestral</option>
                <option value="Anual">Anual</option>
            </Select>
        </div>
        <div>
            <label htmlFor="status" className="block text-sm font-medium text-muted-foreground mb-1">Status</label>
            <Select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
            >
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
            </Select>
        </div>
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? 'Salvando...' : 'Salvar'}
        </Button>
      </div>
    </form>
  );
};

export default AlunoForm;
