import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Bot, Zap, Shield, TrendingUp, MessageSquare, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: "IA Conversacional",
      description: "Assistente inteligente com IBM watsonx para respostas instantâneas e precisas"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Onboarding Rápido",
      description: "Reduza o tempo de integração em até 70% com automação inteligente"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Segurança Corporativa",
      description: "Dados protegidos com criptografia de nível empresarial IBM"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Analytics Avançado",
      description: "Métricas em tempo real sobre engajamento e performance"
    }
  ];

  const integrations = [
    { name: "Microsoft Teams", logo: "https://img.icons8.com/color/96/microsoft-teams.png" },
    { name: "Slack", logo: "https://img.icons8.com/color/96/slack-new.png" },
    { name: "Google Workspace", logo: "https://img.icons8.com/color/96/google-logo.png" },
    { name: "Salesforce", logo: "https://img.icons8.com/color/96/salesforce.png" }
  ];

  const stats = [
    { value: "70%", label: "Redução no tempo de onboarding" },
    { value: "95%", label: "Satisfação dos colaboradores" },
    { value: "24/7", label: "Disponibilidade do assistente" },
    { value: "500+", label: "Empresas já utilizam" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/10">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 pt-32 pb-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by IBM watsonx</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Onboarding Inteligente
              <br />
              <span className="text-primary">Transformado por IA</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Acelere a integração de novos colaboradores com um assistente virtual que responde dúvidas instantaneamente usando seus documentos corporativos
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/chatbot">
                <Button size="lg" className="group">
                  Experimentar Agora
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/metrics">
                <Button size="lg" variant="outline">
                  Ver Métricas
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Animated Chat Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-20 max-w-4xl mx-auto"
          >
            <Card className="p-8 shadow-2xl backdrop-blur-sm bg-card/80 border-2">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <Users className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1 bg-muted p-4 rounded-2xl rounded-tl-none">
                  <p className="text-sm">Como posso solicitar meus benefícios corporativos?</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                  className="flex-1 bg-primary/10 p-4 rounded-2xl rounded-tl-none border border-primary/20"
                >
                  <p className="text-sm">
                    Para solicitar seus benefícios, acesse o portal RH na seção "Meus Benefícios". 
                    Você encontrará as opções de plano de saúde, vale-refeição e auxílio home office. 
                    O prazo de aprovação é de até 48h úteis. 📋
                  </p>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Por que escolher nossa solução?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tecnologia de ponta para transformar a experiência de onboarding da sua empresa
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Integrações Poderosas
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conecte-se facilmente com as ferramentas que sua equipe já usa
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-3 p-6 bg-card rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                <img
                  src={integration.logo}
                  alt={integration.name}
                  className="w-16 h-16 object-contain"
                />
                <span className="text-sm font-medium text-center">{integration.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 bg-gradient-to-br from-primary to-primary-hover text-primary-foreground relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
              <div className="relative max-w-3xl mx-auto text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Pronto para revolucionar seu onboarding?
                </h2>
                <p className="text-lg mb-8 opacity-90">
                  Junte-se a centenas de empresas que já transformaram a experiência de novos colaboradores com IA
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/chatbot">
                    <Button size="lg" variant="secondary" className="group">
                      Começar Gratuitamente
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/documents">
                    <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10">
                      <Clock className="mr-2 w-4 h-4" />
                      Ver Documentação
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
