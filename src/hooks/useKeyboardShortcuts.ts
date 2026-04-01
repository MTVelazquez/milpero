import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useKeyboardShortcuts() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // "/" for search
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement;
        searchInput?.focus();
      }

      // "g" combinations
      if (e.key === 'g' && !e.metaKey && !e.ctrlKey) {
        const nextKey = new Promise<string>((resolve) => {
          const handler = (event: KeyboardEvent) => {
            resolve(event.key);
            document.removeEventListener('keydown', handler);
          };
          document.addEventListener('keydown', handler);
          setTimeout(() => {
            document.removeEventListener('keydown', handler);
            resolve('');
          }, 1000);
        });

        nextKey.then((key) => {
          if (key === 'd') navigate('/mi-campo');
          else if (key === 'p') navigate('/mi-campo');
          else if (key === 's') navigate('/settings');
          else if (key === 'r') navigate('/mi-campo');
          else if (key === 'a') navigate('/mi-campo');
          else if (key === 't') navigate('/misiones');
        });
      }

      // "?" for help
      if (e.key === '?' && e.shiftKey) {
        e.preventDefault();
        // TODO: Open help modal
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);
}
