import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { icon3dHouse, icon3dCompass, icon3dTarget, icon3dProfile } from "@/assets/icons";
import type { ThemeColors } from "@/lib/theme";
import { SPACING, DIMENSIONS, TYPOGRAPHY, ANIMATION, BRAND } from '@/lib/tokens';

const TABS = [
  { path: '/mi-campo', label: 'Campo', icon: icon3dHouse },
  { path: '/explorar', label: 'Explorar', icon: icon3dCompass },
  { path: '/misiones', label: 'Misiones', icon: icon3dTarget },
  { path: '/perfil', label: 'Perfil', icon: icon3dProfile },
];

interface BottomNavProps {
  t: ThemeColors;
}

export function BottomNav({ t }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around safe-area-bottom"
      style={{ height: DIMENSIONS.bottomNav, background: t.nav, borderTop: `1px solid ${t.border}` }}>
      {TABS.map((tab) => {
        const isActive = location.pathname === tab.path || location.pathname.startsWith(tab.path + '/');
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center"
            style={{
              gap: 2,
              padding: `${SPACING.sm}px ${SPACING.xl - 4}px`,
              borderRadius: DIMENSIONS.borderRadius,
              minHeight: DIMENSIONS.minTouchTarget,
              minWidth: DIMENSIONS.minTouchTarget,
              transition: `all ${ANIMATION.fast}ms`,
              ...(isActive ? { background: 'rgba(88,204,2,0.15)' } : {}),
            }}
          >
            <motion.img
              src={tab.icon} alt=""
              style={{ width: 28, height: 28, opacity: isActive ? 1 : 0.35 }}
              animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
              transition={{ duration: ANIMATION.fast / 1000 + 0.05 }}
            />
            <span className="font-bold"
              style={{ fontSize: TYPOGRAPHY.label, color: isActive ? BRAND.green : t.textMuted }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
