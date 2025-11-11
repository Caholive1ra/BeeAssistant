import { Link, useLocation, useNavigate } from "react-router-dom";
import { MessageSquare, BarChart3, FileText, Home, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import logoBee from "@/assets/logo-bee.png";

const menuItems = [
  { icon: Home, label: "Início", path: "/ibm-assistant" },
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
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Logout realizado",
        description: "Até logo!",
      });
      navigate("/auth");
    } catch (error: any) {
      toast({
        title: "Erro ao sair",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <aside className="w-sidebar bg-card border-r border-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <img src={logoBee} alt="Bee Assistant" className="w-10 h-10" />
          <div>
            <h1 className="font-semibold text-lg">Bee Assistant</h1>
            <p className="text-xs text-muted-foreground">Onboarding AI</p>
          </div>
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

      {/* Logout Footer */}
      <div className="p-4 border-t border-border">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="flex items-center gap-3 w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Sair</span>
        </Button>
      </div>
    </aside>
  );
};
