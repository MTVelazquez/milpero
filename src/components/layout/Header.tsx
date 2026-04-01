import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAlertas } from '@/hooks/useAlertas';
import { useAuth } from '@/contexts/AuthContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useNarrativa } from '@/hooks/useNarrativa';
import { useEconomia } from '@/hooks/useEconomia';
import { PlantaGuardiana } from '@/components/gamificacion/PlantaGuardiana';
import { getPlantaEmocion } from '@/lib/plantaEmotionEngine';
import { icon3dFire, icon3dHeart, icon3dCoin, icon3dBell } from '@/assets/icons';

export function Header() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { alertas } = useAlertas();
  const { profile } = useAuth();
  const activeAlerts = alertas.filter(a => !a.reconocida);
  const narrativa = useNarrativa();
  const { economia } = useEconomia();

  const plantaEmocion = getPlantaEmocion({
    corazones: economia?.corazones ?? 5,
    corazonesMax: economia?.corazones_max ?? 5,
    alertasActivas: activeAlerts.length,
    rachaDias: narrativa.racha,
    misionesCompletas: narrativa.diariasCompletas,
    misionesTotal: narrativa.diariasTotal,
    horaDelDia: new Date().getHours(),
    recentLevelUp: false,
    recentXP: false,
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex h-14 items-center gap-1.5 px-3 md:px-4"
      style={{ background: '#FFFFFF', borderBottom: '2px solid #E5E5E5' }}>

      {/* Left: PlantaGuardiana + Level */}
      <button onClick={() => navigate('/mi-campo')} className="shrink-0 hover:scale-110 transition-transform active:scale-95">
        <PlantaGuardiana nivel={narrativa.nivel.nivel} emotion={plantaEmocion} size="sm" />
      </button>

      {/* Level badge */}
      <button onClick={() => navigate('/misiones')} className="shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-white text-sm font-extrabold"
        style={{ background: 'linear-gradient(135deg, #58CC02, #45A700)', boxShadow: '0 3px 0 #3D9400' }}>
        {narrativa.nivel.nivel}
      </button>

      <div className="flex-1" />

      {/* HUD Pills with 3D icons */}
      <div className="flex items-center gap-1.5">
        {/* Streak */}
        <button onClick={() => navigate('/perfil')}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl"
          style={{ background: narrativa.racha > 0 ? 'rgba(255,150,0,0.12)' : 'rgba(0,0,0,0.04)' }}>
          <motion.img src={icon3dFire} alt="" className="w-5 h-5"
            style={{ opacity: narrativa.racha > 0 ? 1 : 0.3 }}
            animate={narrativa.racha > 0 ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }} />
          <span className="text-sm font-extrabold" style={{ color: narrativa.racha > 0 ? '#FF9600' : '#ccc' }}>
            {narrativa.racha}
          </span>
        </button>

        {/* Hearts */}
        <button onClick={() => navigate('/perfil')}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl"
          style={{ background: 'rgba(255,75,75,0.1)' }}>
          <img src={icon3dHeart} alt="" className="w-5 h-5" />
          <span className="text-sm font-extrabold" style={{ color: '#FF4B4B' }}>
            {economia?.corazones ?? 5}
          </span>
        </button>

        {/* Coins */}
        <button onClick={() => navigate('/tienda')}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl"
          style={{ background: 'rgba(255,200,0,0.12)' }}>
          <img src={icon3dCoin} alt="" className="w-5 h-5" />
          <span className="text-sm font-extrabold" style={{ color: '#D4A017' }}>
            {economia?.monedas ?? 0}
          </span>
        </button>

        {/* Alert bell */}
        <button onClick={() => navigate('/alerts')}
          className="relative h-10 w-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors">
          <img src={icon3dBell} alt="" className="w-6 h-6" />
          {activeAlerts.length > 0 && (
            <motion.span
              className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white"
              style={{ background: '#FF4B4B' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
            >
              {activeAlerts.length > 9 ? '9+' : activeAlerts.length}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
}
