import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { useCheckout } from "@/contexts/CheckoutContext";
import logo from "@/assets/logo-inclusao.png";

const navLinks = [
  { label: "NOVOS MEMBROS", path: "/new-members" },
  { label: "PREÇOS", path: "/pricing" },
  { label: "ESTÚDIOS", path: "/studios" },
  { label: "PROFISSIONAIS", path: "/practitioners" },
  { label: "FAQ", path: "/faq" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { openBooking } = useCheckout();

  return (
    <header className="sticky top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 shadow-sm animate-slide-down">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="IncluAção" className="h-10 md:h-12 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                location.pathname === link.path
                  ? "rainbow-text border-b-2 rainbow-border"
                  : "text-foreground hover:rainbow-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/account"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-foreground hover:rainbow-text transition-colors"
          >
            <User className="w-4 h-4" />
            Conta
          </Link>
          <button
            onClick={() => openBooking()}
            className="hidden md:inline-flex rainbow-gradient text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all duration-300"
          >
            Agendar sessão
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-muted transition-colors"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border px-6 py-6 space-y-4 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-foreground hover:rainbow-text transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-border space-y-3">
            <Link
              to="/account"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-foreground"
            >
              Conta
            </Link>
            <button
              onClick={() => { setMenuOpen(false); openBooking(); }}
              className="block w-full rainbow-gradient text-white px-6 py-3 rounded-full text-sm font-medium text-center hover:opacity-90 transition-all"
            >
              Agendar sessão
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
