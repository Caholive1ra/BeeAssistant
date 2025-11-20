import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import logoBee from "@/assets/logo-bee.png";
import { useAuth } from "@/context/AuthContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, register, isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate("/chatbot");
    }
  }, [authLoading, isAuthenticated, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
        toast({
          title: "Login successful!",
          description: "Welcome back to Bee Assistant.",
        });
        navigate("/chatbot");
      } else {
        await register(email, password);
        toast({
          title: "Account created!",
          description: "You can log in now.",
        });
        setIsLogin(true);
      }
    } catch (error: any) {
      toast({
        title: "Authentication error",
        description: error.message ?? "Could not complete the action.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Flying bees animation
  const bees = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: i * 2,
    duration: 15 + Math.random() * 10,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/10 flex items-center justify-center p-4">
      {/* Flying Bees Background */}
      {bees.map((bee) => (
        <motion.div
          key={bee.id}
          className="absolute w-8 h-8 opacity-20"
          initial={{ x: `${bee.x}vw`, y: `${bee.y}vh` }}
          animate={{
            x: [`${bee.x}vw`, `${(bee.x + 50) % 100}vw`, `${bee.x}vw`],
            y: [`${bee.y}vh`, `${(bee.y + 30) % 100}vh`, `${bee.y}vh`],
          }}
          transition={{
            duration: bee.duration,
            repeat: Infinity,
            delay: bee.delay,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-primary">
            <polygon points="50,20 35,50 50,60 65,50" />
            <polygon points="50,60 35,50 50,80 65,50" />
            <circle cx="50" cy="40" r="12" />
            <circle cx="50" cy="70" r="10" />
          </svg>
        </motion.div>
      ))}

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="p-8 backdrop-blur-sm bg-card/95 shadow-2xl border-2">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <motion.img
              src={logoBee}
              alt="Bee Assistant"
              className="w-24 h-24"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {isLogin ? "Welcome back!" : "Create account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin
                ? "Sign in to access Bee Assistant"
                : "Create an account to start"}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Processing..." : isLogin ? "Sign in" : "Sign up"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Auth;
