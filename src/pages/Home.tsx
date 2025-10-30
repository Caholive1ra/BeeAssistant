import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  FileText,
  TrendingUp,
  PlayCircle,
  BookOpen,
  Lightbulb,
  Zap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const Home = () => {
  const quickActions = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Iniciar Conversa",
      description: "Faça perguntas ao assistente",
      path: "/chatbot",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Ver Documentos",
      description: "Acesse documentos corporativos",
      path: "/documents",
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Análise de Métricas",
      description: "Confira seu progresso",
      path: "/metrics",
      color: "bg-green-500/10 text-green-500",
    },
  ];

  const helpSections = [
    {
      icon: <PlayCircle className="w-5 h-5" />,
      title: "Como Começar",
      items: [
        "Inicie uma conversa com o assistente clicando em 'Chat Assistant'",
        "Faça perguntas sobre processos, benefícios ou políticas da empresa",
        "O assistente usa documentos corporativos para dar respostas precisas",
      ],
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Recursos Disponíveis",
      items: [
        "Chat IA com respostas instantâneas baseadas em documentos",
        "Biblioteca de documentos organizados por categoria",
        "Métricas de uso e engajamento em tempo real",
      ],
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Dicas de Uso",
      items: [
        "Seja específico nas perguntas para respostas mais precisas",
        "Use o histórico para revisar conversas anteriores",
        "Consulte documentos diretamente se preferir ler o conteúdo completo",
      ],
    },
  ];

  const faqs = [
    {
      question: "Como o assistente responde minhas perguntas?",
      answer:
        "O assistente usa IBM watsonx para processar suas perguntas e buscar informações relevantes em documentos corporativos aprovados pela empresa.",
    },
    {
      question: "Minhas conversas são privadas?",
      answer:
        "Sim, todas as conversas são criptografadas e acessíveis apenas por você e administradores autorizados da empresa.",
    },
    {
      question: "O que fazer se não encontrar a resposta?",
      answer:
        "Você pode reformular a pergunta ou entrar em contato com o RH diretamente. O assistente está sempre aprendendo!",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bem-vindo ao <span className="text-primary">Bee Assistant</span> 🐝
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Seu assistente inteligente de onboarding. Estamos aqui para ajudá-lo a
            se integrar rapidamente e encontrar todas as informações que precisa.
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            Ações Rápidas
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Link to={action.path}>
                  <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group h-full">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${action.color} group-hover:scale-110 transition-transform`}
                    >
                      {action.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center justify-between">
                      {action.title}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {action.description}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Help Sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Central de Ajuda</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {helpSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      {section.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-6">Perguntas Frequentes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card className="p-6">
                  <h3 className="font-semibold mb-3 text-primary">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-primary/10 to-primary/5">
            <h2 className="text-2xl font-bold mb-4">Pronto para começar?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Inicie uma conversa com o Bee Assistant e tire todas as suas dúvidas
              sobre a empresa!
            </p>
            <Link to="/chatbot">
              <Button size="lg" className="group">
                Começar Agora
                <MessageSquare className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
