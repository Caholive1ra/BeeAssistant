import { Link, useLocation } from "react-router-dom";
import { MessageSquare, BarChart3, FileText, Home, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: MessageSquare, label: "Chat Assistant", path: "/chatbot" },
  { icon: BarChart3, label: "Métricas", path: "/metrics" },
  { icon: FileText, label: "Documentos", path: "/documents" },
];

const historyItems = [
  "Como configurar acesso ao sistema...",
  "Relatório de vendas do último mês...",
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-sidebar bg-card border-r border-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-center gap-2">
          <div className="text-4xl">🐝</div>
          <h1 className="text-xl font-bold text-primary">Bee Assistant</h1>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-full border-2 transition-all font-semibold text-sm",
                "hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isActive
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-primary text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        {/* History Section */}
        <div className="pt-8">
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-4 mb-3">
            Histórico
          </h2>
          <div className="space-y-2">
            {historyItems.map((item, index) => (
              <div
                key={index}
                className="px-4 py-2 text-sm text-foreground/80 hover:text-foreground cursor-pointer truncate transition-colors"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Settings Footer */}
      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground transition-colors w-full text-left rounded-lg hover:bg-card/50">
          <Settings className="w-4 h-4" />
          <span className="text-sm font-medium">Configurações</span>
        </button>
      </div>
    </aside>
  );
};
