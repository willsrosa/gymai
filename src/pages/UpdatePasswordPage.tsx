import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useToast } from '../hooks/useToast';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const UpdatePasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { session } = useAuth();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // This page is only for users who came from a password reset link.
    // Supabase automatically signs them in and emits a `PASSWORD_RECOVERY` event.
    // If there's no session, they shouldn't be here.
    if (!session) {
        addToast({ title: 'Sessão inválida', description: 'Por favor, faça login ou solicite um novo link de recuperação.', type: 'error' });
        navigate('/login');
    }
  }, [session, navigate, addToast]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      addToast({ title: 'Erro', description: error.message, type: 'error' });
    } else {
      addToast({ title: 'Sucesso!', description: 'Sua senha foi atualizada. Você será redirecionado.', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 2000);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleUpdatePassword} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-foreground">Crie sua Nova Senha</h2>
      <div className="space-y-1">
        <label htmlFor="password" className="block text-sm font-medium text-muted-foreground mb-1">Nova Senha</label>
        <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Salvar Nova Senha
      </Button>
    </form>
  );
};

export default UpdatePasswordPage;
