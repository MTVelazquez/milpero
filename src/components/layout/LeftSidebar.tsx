import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import type { ThemeColors } from '@/lib/theme';
import { SPACING, DIMENSIONS, TYPOGRAPHY, ANIMATION, BRAND } from '@/lib/tokens';
import {
  icon3dHouse, icon3dCompass, icon3dTarget, icon3dTrophy,
  icon3dShop, icon3dProfile, icon3dSeedling,
} from '@/assets/icons';

const NAV_ITEMS = [
  { path: '/mi-campo', label: 'CAMPO', icon: icon3dHouse },
  { path: '/explorar', label: 'EXPLORAR', icon: icon3dCompass },
  { path: '/misiones', label: 'MISIONES', icon: icon3dTarget },
  { path: '/logros', label: 'LOGROS', icon: icon3dTrophy },
  { path: '/tienda', label: 'TIENDA', icon: icon3dShop },
  { path: '/perfil', label: 'PERFIL', icon: icon3dProfile },
];

interface LeftSidebarProps {
  t: ThemeColors;
}

export function LeftSidebar({ t }: LeftSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useAppStore();

  return (
    <aside className="fixed left-0 top-0 bottom-0 flex flex-col z-20"
      style={{ width: DIMENSIONS.leftSidebar, padding: `${SPACING['2xl']}px ${SPACING.lg}px` }}>
      {/* Logo */}
      <button onClick={() => navigate('/mi-campo')} className="flex items-center"
        style={{ gap: 10, paddingLeft: SPACING.md, marginBottom: 40, minHeight: DIMENSIONS.minTouchTarget }}>
        <img src={icon3dSeedling} alt="" style={{ width: DIMENSIONS.iconLg, height: DIMENSIONS.iconLg }} />
        <span className="font-extrabold" style={{ fontSize: TYPOGRAPHY.display - 4, color: BRAND.green }}>SmartGrow</span>
      </button>

      {/* Nav items */}
      <nav className="flex-1" style={{ display: 'flex', flexDirection: 'column', gap: SPACING.xs }}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center text-left"
              style={{
                gap: SPACING.md,
                padding: `${SPACING.md}px ${SPACING.lg}px`,
                borderRadius: DIMENSIONS.borderRadius * 0.75,
                minHeight: DIMENSIONS.minTouchTarget,
                background: isActive ? 'rgba(88,204,2,0.15)' : 'transparent',
                transition: `background ${ANIMATION.fast}ms`,
              }}
              whileHover={{ background: isActive ? 'rgba(88,204,2,0.15)' : 'rgba(255,255,255,0.04)' }}
              whileTap={{ scale: 0.97 }}
            >
              <img src={item.icon} alt="" style={{ width: DIMENSIONS.iconLg, height: DIMENSIONS.iconLg, opacity: isActive ? 1 : 0.45 }} />
              <span className="font-bold tracking-wide"
                style={{ fontSize: 15, color: isActive ? BRAND.green : t.textSecondary }}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Theme toggle */}
      <motion.button onClick={toggleTheme}
        className="flex items-center"
        style={{
          gap: SPACING.md,
          padding: `${SPACING.md}px ${SPACING.lg}px`,
          borderRadius: DIMENSIONS.borderRadius * 0.75,
          minHeight: DIMENSIONS.minTouchTarget,
          transition: `background ${ANIMATION.fast}ms`,
        }}
        whileHover={{ background: 'rgba(255,255,255,0.04)' }}
        whileTap={{ scale: 0.97 }}>
        {theme === 'dark'
          ? <Sun style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, color: BRAND.gold }} />
          : <Moon style={{ width: DIMENSIONS.iconMd, height: DIMENSIONS.iconMd, color: BRAND.purple }} />}
        <span className="font-bold" style={{ fontSize: 15, color: t.textSecondary }}>
          {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        </span>
      </motion.button>
    </aside>
  );
}
