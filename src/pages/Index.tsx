import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Bot, Zap, Shield, TrendingUp, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import logoBee from "@/assets/logo-bee.png";
import { useAuth } from "@/context/AuthContext";

const Index = () => {
  const { user } = useAuth();
  const userInitial = (user?.email?.charAt(0) ?? "U").toUpperCase();

  const features = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: "Conversational AI",
      description: "Intelligent assistant powered by IBM watsonx for instant, precise answers"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Faster Onboarding",
      description: "Reduce integration time by up to 70% with automation"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Data protected with IBM-grade encryption and controls"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Advanced Analytics",
      description: "Real-time metrics about engagement and performance"
    }
  ];

  const integrations = [
    { name: "Microsoft Teams", logo: "https://img.icons8.com/color/96/microsoft-teams.png" },
    { name: "Slack", logo: "https://img.icons8.com/color/96/slack-new.png" },
    { name: "Google Workspace", logo: "https://img.icons8.com/color/96/google-logo.png" },
    { name: "Salesforce", logo: "https://img.icons8.com/color/96/salesforce.png" }
  ];

  const stats = [
    { value: "70%", label: "Less onboarding time" },
    { value: "95%", label: "Employee satisfaction" },
    { value: "24/7", label: "Assistant availability" },
    { value: "500+", label: "Companies already using it" }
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
              className="mb-6 flex justify-center"
            >
              <img
                src={logoBee}
                alt="Bee Assistant logo"
                className="w-20 h-20 object-contain drop-shadow-lg"
              />
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Intelligent Onboarding
              <br />
              <span className="text-primary">Powered by AI</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Accelerate new-hire integration with a virtual assistant that answers questions instantly using your corporate documents.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/auth">
                <Button size="lg" className="group">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
                  <span className="text-sm font-semibold text-brand-yellow">{userInitial}</span>
                </div>
                <div className="flex-1 bg-muted p-4 rounded-2xl rounded-tl-none">
                  <p className="text-sm">How can I request my corporate benefits?</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <img
                    src={logoBee}
                    alt="Bee Assistant bot"
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                  className="flex-1 bg-primary/10 p-4 rounded-2xl rounded-tl-none border border-primary/20"
                >
                  <p className="text-sm">
                    Visit the HR portal and open the “My Benefits” section. There you can request health care, meal allowance, or remote-work stipend. Approvals take up to 48 business hours. 📋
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
              Why choose our solution?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology to transform your company’s onboarding experience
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
              Powerful Integrations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect seamlessly with the tools your team already uses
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
                  Ready to revolutionize onboarding?
                </h2>
                <p className="text-lg mb-8 opacity-90">
                  Join hundreds of companies that already elevated their new-hire experience with AI.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/auth">
                    <Button size="lg" variant="secondary" className="group">
                      Start for Free
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
