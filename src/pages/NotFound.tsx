import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-6">
      <div className="max-w-md rounded-2xl border border-white/10 bg-card p-8 sm:p-10 space-y-5">
        <p className="winter-kicker text-primary">Error 404</p>
        <h1 className="winter-heading text-4xl">Page not found.</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The route <span className="font-mono text-foreground">{location.pathname}</span> does not exist.
        </p>
        <a href="/" className="frost-button text-xs uppercase tracking-[0.06em]">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio
        </a>
      </div>
    </div>
  );
};

export default NotFound;
