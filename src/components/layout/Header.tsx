import React from 'react';
import { Menu, Bell, User, Search, LogOut } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../hooks/useToast';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { signOut } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    addToast({ title: 'Você saiu!', description: 'Até a próxima.', type: 'info' });
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-card border-b">
      <div className="flex items-center">
        <button onClick={() => setSidebarOpen(true)} className="text-muted-foreground lg:hidden">
          <Menu className="h-6 w-6" />
        </button>
        <div className="relative ml-4 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full pl-10 pr-4 py-2 border bg-background border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
        </div>
      </div>
      <div className="flex items-center space-x-2 md:space-x-4">
        <ThemeToggle />
        <button className="text-muted-foreground hover:text-foreground p-2 rounded-full hover:bg-accent">
          <Bell className="h-5 w-5" />
        </button>
        <button 
          onClick={handleSignOut}
          className="text-muted-foreground hover:text-foreground p-2 rounded-full hover:bg-accent"
          title="Sair"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
