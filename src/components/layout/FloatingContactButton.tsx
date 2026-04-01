import { MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function FloatingContactButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/contact')}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-earth-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
      aria-label="Contactar"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
