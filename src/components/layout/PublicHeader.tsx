import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { GlowButton } from '@/components/ui/GlowButton';
import { useAuth } from '@/contexts/AuthContext';

interface PublicHeaderProps {
  currentPage: 'landing' | 'pricing' | 'about' | 'contact' | 'privacy';
  variant?: 'transparent' | 'solid';
}

export function PublicHeader({ currentPage, variant = 'transparent' }: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showBg = scrolled || variant === 'solid';

  const getLinkClasses = (page: string) => {
    const isActive = currentPage === page;
    return `text-sm font-medium font-sans transition-colors duration-200 cursor-pointer ${
      isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
    }`;
  };

  const dashboardLink = user ? '/mi-campo' : '/auth';

  const scrollToSection = (id: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/#' + id);
  };

  const scrollToTop = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        showBg
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        <button onClick={scrollToTop} className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <Leaf className="h-7 w-7 text-primary" />
          <span className="text-xl text-foreground">SmartGrow</span>
        </button>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <span onClick={scrollToTop} className={getLinkClasses('landing')}>Inicio</span>
          <Link to="/precios" className={getLinkClasses('pricing')}>Precios</Link>
          <Link to="/about" className={getLinkClasses('about')}>Nosotros</Link>
          <Link to="/contact" className={getLinkClasses('contact')}>Contacto</Link>
          <Link to={dashboardLink}>
            <GlowButton size="sm">Dashboard</GlowButton>
          </Link>
        </nav>

        {/* Mobile */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64 bg-background border-l border-border">
            <nav className="flex flex-col gap-4 mt-8">
              <span className={getLinkClasses('landing')} onClick={() => { scrollToTop(); setMobileMenuOpen(false); }}>Inicio</span>
              <Link to="/precios" className={getLinkClasses('pricing')} onClick={() => setMobileMenuOpen(false)}>Precios</Link>
              <Link to="/about" className={getLinkClasses('about')} onClick={() => setMobileMenuOpen(false)}>Nosotros</Link>
              <Link to="/contact" className={getLinkClasses('contact')} onClick={() => setMobileMenuOpen(false)}>Contacto</Link>
              <Link to="/privacy" className={getLinkClasses('privacy')} onClick={() => setMobileMenuOpen(false)}>Privacidad</Link>
              <Link to={dashboardLink} className="mt-4" onClick={() => setMobileMenuOpen(false)}>
                <GlowButton className="w-full">Dashboard</GlowButton>
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
