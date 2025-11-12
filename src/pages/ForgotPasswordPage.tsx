import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useToast } from '../hooks/useToast';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Loader2 } from 'lucide-react';

const ForgotPasswordPage: React.FC = () => {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      addToast({ title: 'Erro', description: error.message, type: 'error' });
    } else {
      addToast({ title: 'Email Enviado!', description: 'Verifique sua caixa de entrada para o link de redefinição.', type: 'success' });
      setSent(true);
    }
    setLoading(false);
  };

  if (sent) {
    return (
        <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Verifique seu Email</h2>
            <p className="text-muted-foreground">
                Enviamos um link para {email} para você poder redefinir sua senha.
            </p>
            <Link to="/login">
                <Button variant="outline">Voltar para o Login</Button>
            </Link>
        </div>
    );
  }

  return (
    <form onSubmit={handlePasswordReset} className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-foreground">Recuperar Senha</h2>
      <p className="text-center text-sm text-muted-foreground">
        Digite seu email e enviaremos um link para você voltar a acessar sua conta.
      </p>
      <div className="space-y-1">
        <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Enviar Link de Recuperação
      </Button>
      <p className="text-center text-sm">
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Lembrou a senha? Voltar para o login
        </Link>
      </p>
    </form>
  );
};

export default ForgotPasswordPage;
