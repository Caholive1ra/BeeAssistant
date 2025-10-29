import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, 
  DollarSign, 
  MessageSquare, 
  FileSearch, 
  TrendingUp,
  Download 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { month: "Jan", messages: 245, cost: 12.3, queries: 180 },
  { month: "Fev", messages: 312, cost: 15.6, queries: 220 },
  { month: "Mar", messages: 428, cost: 21.4, queries: 310 },
  { month: "Abr", messages: 389, cost: 19.5, queries: 285 },
  { month: "Mai", messages: 502, cost: 25.1, queries: 380 },
  { month: "Jun", messages: 615, cost: 30.8, queries: 450 },
];

const categoryData = [
  { name: "Benefícios", value: 35 },
  { name: "Processos", value: 28 },
  { name: "Cultura", value: 22 },
  { name: "Outros", value: 15 },
];

const COLORS = ["hsl(217, 91%, 50%)", "hsl(217, 89%, 61%)", "hsl(217, 100%, 42%)", "hsl(214, 15%, 91%)"];

export default function Metrics() {
  const currentMonth = monthlyData[monthlyData.length - 1];
  const previousMonth = monthlyData[monthlyData.length - 2];
  
  const messageGrowth = ((currentMonth.messages - previousMonth.messages) / previousMonth.messages * 100).toFixed(1);
  const costGrowth = ((currentMonth.cost - previousMonth.cost) / previousMonth.cost * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard de Métricas</h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe o consumo da API e performance do sistema
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Exportar CSV
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-md hover:shadow-lg transition-smooth">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Mensagens
              </CardTitle>
              <MessageSquare className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.messages}</div>
            <p className="text-xs text-success flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              +{messageGrowth}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md hover:shadow-lg transition-smooth">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Custo Mensal
              </CardTitle>
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {currentMonth.cost.toFixed(2)}</div>
            <p className="text-xs text-warning flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              +{costGrowth}% vs mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md hover:shadow-lg transition-smooth">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Queries Discovery
              </CardTitle>
              <FileSearch className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.queries}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Documentos consultados
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md hover:shadow-lg transition-smooth">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Usuários Ativos
              </CardTitle>
              <BarChart3 className="w-4 h-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground mt-1">
              Últimos 30 dias
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Messages & Cost Chart */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Mensagens e Custo ao Longo do Tempo</CardTitle>
            <CardDescription>
              Evolução mensal de mensagens processadas e custo da API
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="messages"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--accent))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Queries Chart */}
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle>Consultas ao Discovery (RAG)</CardTitle>
            <CardDescription>
              Volume de queries realizadas na base de conhecimento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="queries" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="border-border shadow-md lg:col-span-2">
          <CardHeader>
            <CardTitle>Distribuição de Categorias</CardTitle>
            <CardDescription>
              Tipos de dúvidas mais comuns dos colaboradores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
