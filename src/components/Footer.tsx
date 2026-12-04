const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-8">
      <div className="winter-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-muted-foreground">
        <p>© {currentYear} Jyoti Prakash</p>
        <p>Press Ctrl+K for quick navigation · Chennai, IN</p>
      </div>
    </footer>
  );
};

export default Footer;
