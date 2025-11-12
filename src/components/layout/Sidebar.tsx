import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { LayoutDashboard, Users, Dumbbell, Settings, X, BarChart3, BrainCircuit } from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/alunos', icon: Users, label: 'Alunos' },
    { to: '/exercicios', icon: Dumbbell, label: 'Exercícios' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/assistentes', icon: BrainCircuit, label: 'Assistentes' },
  ];

  const baseLinkClasses = "flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors";
  const inactiveLinkClasses = "text-muted-foreground hover:bg-accent hover:text-accent-foreground";
  const activeLinkClasses = "bg-primary text-primary-foreground";

  return (
    <>
      {/* Mobile sidebar overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden",
          sidebarOpen ? "block" : "hidden"
        )}
        onClick={() => setSidebarOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:relative inset-y-0 left-0 w-64 bg-card border-r p-4 transform transition-transform duration-300 ease-in-out z-30",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Gym AI</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground">
            <X />
          </button>
        </div>
        
        <nav className="flex-1 flex flex-col justify-between h-[calc(100%-120px)]">
          <ul className="space-y-2">
            {navItems.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => cn(baseLinkClasses, isActive ? activeLinkClasses : inactiveLinkClasses)}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div>
             <NavLink
                to="/settings"
                className={({ isActive }) => cn(baseLinkClasses, isActive ? activeLinkClasses : inactiveLinkClasses)}
                onClick={() => setSidebarOpen(false)}
              >
                <Settings className="mr-3 h-5 w-5" />
                Configurações
              </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
