import Index from "@/pages/Index";
import Home from "@/pages/Home";
import { Layout } from "./Layout";
import { useAuth } from "@/context/AuthContext";

export const AuthenticatedHome = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <Layout>
        <Home />
      </Layout>
    );
  }

  return <Index />;
};
