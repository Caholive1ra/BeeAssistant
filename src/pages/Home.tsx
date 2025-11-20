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
import logoBee from "@/assets/logo-bee.png";

const Home = () => {
  const quickActions = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Start a Conversation",
      description: "Ask the assistant anything",
      path: "/chatbot",
      color: "bg-brand-yellow/10 text-brand-yellow",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "View Documents",
      description: "Access corporate files",
      path: "/documents",
      color: "bg-brand-purple/15 text-brand-purple",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Metrics Analysis",
      description: "Review your progress",
      path: "/metrics",
      color: "bg-brand-plum/20 text-brand-plum",
    },
  ];

  const helpSections = [
    {
      icon: <PlayCircle className="w-5 h-5" />,
      title: "How to Get Started",
      items: [
        "Start a conversation by clicking “Chat Assistant”",
        "Ask about processes, benefits, or company policies",
        "The assistant uses corporate documents for accurate answers",
      ],
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Available Resources",
      items: [
        "AI chat with instant, document-backed replies",
        "Document library organized by category",
        "Real-time usage and engagement metrics",
      ],
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Usage Tips",
      items: [
        "Be specific to receive more precise answers",
        "Use history to review previous conversations",
        "Open documents directly if you prefer to read full content",
      ],
    },
  ];

  const faqs = [
    {
      question: "How does the assistant answer my questions?",
      answer:
        "It uses IBM watsonx to process each prompt and retrieve relevant information from approved corporate documents.",
    },
    {
      question: "Are my conversations private?",
      answer:
        "Yes. Every conversation is encrypted and only visible to you and authorized administrators.",
    },
    {
      question: "What if I can’t find an answer?",
      answer:
        "Rephrase the question or contact HR directly. The assistant is always learning!",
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
            Welcome to <span className="text-brand-yellow">Bee Assistant</span>
            <img
              src={logoBee}
              alt="Bee Assistant logo"
              className="inline-block w-10 h-10 align-middle ml-3"
            />
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Your intelligent onboarding assistant, here to help you ramp up quickly and find every answer you need.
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
            <Zap className="w-6 h-6 text-brand-purple" />
            Quick Actions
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
          <h2 className="text-2xl font-bold mb-6">Help Center</h2>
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
                    <div className="w-10 h-10 bg-brand-purple/10 rounded-lg flex items-center justify-center text-brand-purple">
                      {section.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-brand-yellow flex-shrink-0 mt-0.5" />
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
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card className="p-6">
                  <h3 className="font-semibold mb-3 text-brand-purple">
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
          <Card className="p-8 bg-gradient-to-r from-brand-plum/70 via-brand-purple/70 to-brand-yellow/60">
            <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Start a conversation with Bee Assistant and get instant answers about your company.
            </p>
            <Link to="/chatbot">
              <Button
                size="lg"
                className="group bg-brand-yellow text-brand-plum hover:bg-brand-yellow/90 border-none shadow-lg"
              >
                Get Started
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
