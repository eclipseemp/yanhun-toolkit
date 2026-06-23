import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Swords, Sparkles, Shield, ChevronLeft, ChevronRight, Gamepad2 } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'damage', label: '伤害计算', icon: Swords, path: '/damage', color: 'text-red-400', desc: 'Damage Calc' },
  { id: 'heming', label: '和鸣模拟', icon: Sparkles, path: '/heming', color: 'text-purple-400', desc: 'Gacha Sim' },
  { id: 'reforge', label: '装备重铸', icon: Shield, path: '/reforge', color: 'text-amber-400', desc: 'Reforge' },
];

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = NAV_ITEMS.find(i => location.pathname.startsWith(i.path))?.id || 'damage';

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className={`relative flex flex-col border-r border-border bg-card/50 backdrop-blur-sm transition-all duration-300 ${collapsed ? 'w-16' : 'w-[220px]'}`}>
        <div className="flex items-center gap-3 px-4 h-14 border-b border-border shrink-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
            <Gamepad2 className="w-5 h-5 text-primary" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-sm font-bold text-foreground leading-tight whitespace-nowrap">燕云工具集</h1>
              <p className="text-xs text-muted-foreground">v2.0</p>
            </div>
          )}
        </div>
        <nav className="flex-1 py-3 space-y-1 px-2">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-accent/10 hover:text-accent ${isActive ? 'bg-accent/15 text-accent shadow-sm' : 'text-muted-foreground'}`}>
                <Icon className={`w-5 h-5 shrink-0 ${item.color}`} />
                {!collapsed && (
                  <div className="flex flex-col items-start overflow-hidden">
                    <span className="text-sm font-semibold leading-tight whitespace-nowrap">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
        <button onClick={() => setCollapsed(!collapsed)} className="flex items-center justify-center h-10 border-t border-border text-muted-foreground hover:text-foreground transition-colors">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>
      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between h-14 px-6 border-b border-border bg-card/30 shrink-0">
          <h2 className="text-lg font-bold text-foreground">{NAV_ITEMS.find(i => i.id === activeTab)?.label}</h2>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
      <Toaster theme="dark" position="top-center" toastOptions={{ style: { backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-foreground)' } }} />
    </div>
  );
}